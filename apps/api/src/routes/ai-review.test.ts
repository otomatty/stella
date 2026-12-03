import { eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getDb } from "../db/client.js";
import { aiReviewJobs, profiles, submissions, tenants } from "../db/schema.js";
import type { Env } from "../env.js";
import { AI_REVIEW_RATE_LIMIT, leaseAiReviewJob } from "../lib/ai-review-queue.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { submissionsRoute } from "./submissions.js";

describe("AI レビューの待ち行列", () => {
  let database: ReturnType<typeof sqliteD1>;
  let db: ReturnType<typeof getDb>;
  beforeEach(async () => {
    database = sqliteD1();
    db = getDb({ DB: database.binding } as unknown as Env);
    await db.insert(tenants).values({ id: "ses", name: "テスト" });
    await db.insert(profiles).values({ id: "learner", role: "student", displayName: "受講者" });
  });
  afterEach(() => database.sqlite.close());

  it("リース中の行は別の処理が取らず、60 秒に 20 回を超えて呼ばない", async () => {
    const [row] = await db
      .insert(submissions)
      .values({
        studentId: "learner",
        stageTitle: "開発環境",
        assignmentTitle: "課題",
        code: "",
      })
      .returning({ id: submissions.id });
    await db.insert(aiReviewJobs).values({
      submissionId: row.id,
      nextAttemptAt: new Date(),
      enqueuedAt: new Date(),
    });
    const now = Date.now();
    const leased = await leaseAiReviewJob(db, { now, leaseMs: 60_000 });
    expect(leased?.submissionId).toBe(row.id);
    expect(await leaseAiReviewJob(db, { now: now + 1_000, leaseMs: 60_000 })).toBeNull();
    // リースの期限が切れたら取り直せる。
    expect(await leaseAiReviewJob(db, { now: now + 61_000, leaseMs: 60_000 })).not.toBeNull();

    // 直近 60 秒に上限ぶんのリースがあれば、待っている行があっても取らない。
    const rows = Array.from({ length: AI_REVIEW_RATE_LIMIT.limit }, (_, i) => `busy-${i}`);
    const later = now + 200_000;
    for (const id of rows) {
      await db.batch([
        db.insert(submissions).values({
          id,
          studentId: "learner",
          stageTitle: "開発環境",
          assignmentTitle: "x",
          code: "",
        }),
        db.insert(aiReviewJobs).values({
          submissionId: id,
          state: "done",
          nextAttemptAt: new Date(later),
          leasedAt: new Date(later - 30_000),
          enqueuedAt: new Date(later),
        }),
      ]);
    }
    await db
      .update(aiReviewJobs)
      .set({ leaseUntil: null, nextAttemptAt: new Date(later - 1) })
      .where(eq(aiReviewJobs.submissionId, row.id));
    expect(await leaseAiReviewJob(db, { now: later, leaseMs: 60_000 })).toBeNull();
    expect(await leaseAiReviewJob(db, { now: later + 31_000, leaseMs: 60_000 })).not.toBeNull();
  });
});

describe("旧形式の提出も、確定前の下書きは受講者に返さない", () => {
  it("判定前は AI の指摘・総評を隠し、確定後は講師が採用した指摘だけを返す", async () => {
    const database = sqliteD1();
    const env = { DB: database.binding, AUTH_JWT_SECRET: "test-secret" } as unknown as Env;
    const db = getDb(env);
    await db.batch([
      db.insert(tenants).values({ id: "ses", name: "テスト" }),
      db.insert(profiles).values([
        { id: "learner", displayName: "受講者", role: "student" },
        { id: "teacher", displayName: "講師", role: "admin" },
      ]),
    ]);
    const token = await signAccessToken("test-secret", "learner", "l@example.com");
    const teacher = await signAccessToken("test-secret", "teacher", "t@example.com");
    const { app } = mountTestApp(env, submissionsRoute);
    const created = await request(app, env, "/api/submissions", {
      method: "POST",
      token,
      body: JSON.stringify({
        assignmentId: "exercise",
        stageTitle: "旧ステージ",
        assignmentTitle: "演習",
        code: "x",
        priority: "normal",
      }),
    });
    const id = (await json<{ row: { id: string } }>(created)).row.id;
    const suggestion = (sid: string, adopted: boolean | null) => ({
      id: sid,
      line: 1,
      severity: "low",
      category: "命名",
      body: `AI の指摘 ${sid}`,
      adopted,
    });
    const patch = (body: object) =>
      request(app, env, `/api/submissions/${id}`, {
        method: "PATCH",
        token: teacher,
        body: JSON.stringify(body),
      });
    await patch({
      aiReady: true,
      aiSuggestions: [suggestion("a", null), suggestion("b", true), suggestion("c", false)],
      reviewNotes: "AI の下書きの総評",
    });
    const before = await json<{ row: Record<string, unknown> }>(
      await request(app, env, `/api/submissions/${id}`, { token }),
    );
    expect(before.row).toMatchObject({ ai_suggestions: [], review_notes: "", rubric: [] });
    await patch({ verdict: "pass", reviewNotes: "講師の総評" });
    const after = await json<{
      rows: { ai_suggestions: { id: string }[]; review_notes: string }[];
    }>(await request(app, env, "/api/submissions/mine", { token }));
    expect(after.rows[0].ai_suggestions.map((s) => s.id)).toEqual(["b"]);
    expect(after.rows[0].review_notes).toBe("講師の総評");
    database.sqlite.close();
  });
});
