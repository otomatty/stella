/**
 * 週次の育成メモ (#38・07 §6.5): cron の積み・書き (AI と機械的な要約)・講師の画面の権限と対応。
 * 実 SQLite (全マイグレーション) に対して cron と route を通す。AI の呼び出しだけを差し替える。
 */

import type { MentorMemoView } from "@stella/shared/mentoring/weekly-memo";
import { and, eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getDb } from "../db/client.js";
import {
  aiReviews,
  enrollments,
  mentorMemos,
  notifications,
  profiles,
  sections,
  skillEvidence,
  skills,
  stages,
  studyActivity,
  submissionReviews,
  submissions,
  taskLocalRuns,
  taskProgress,
  taskFixedStartUses,
  taskHelpOpens,
  tasks,
  tenants,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { completeJsonSchema } from "../lib/anthropic-complete.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import {
  collectMemoMaterial,
  enqueueWeeklyMemos,
  MAX_MEMO_ATTEMPTS,
  memoWeekOf,
  runMentorMemoCron,
} from "../lib/mentor-memo.js";
import { notifyStumbles } from "../lib/stumble-alerts.js";
import { buildMentorMemoPrompt, MENTOR_MEMO_PROMPT_VERSION } from "../lib/mentor-memo-prompt.js";
import { helpSupportEvents } from "../lib/task-help.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { mentorMemosRoute } from "./mentor-memos.js";

vi.mock("../lib/anthropic-complete.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../lib/anthropic-complete.js")>();
  return { ...actual, completeJsonSchema: vi.fn() };
});
const complete = vi.mocked(completeJsonSchema);

const SECRET = "mentor-memo-test-secret";
const HASH = "a".repeat(64);
const MIN = 60_000;
/** 水曜 12:00 (日本時間)。メモを書く週は 10/5 (月) 〜 10/11 (日)。 */
const NOW = new Date("2026-10-14T03:00:00Z");
const WEEK = "2026-10-05";

let database: ReturnType<typeof sqliteD1>;
let env: Env;
let db: ReturnType<typeof getDb>;
let app: ReturnType<typeof mountTestApp>["app"];

const token = (id: string) => signAccessToken(SECRET, id, `${id}@example.test`);
const get = async (path: string, as: string) => request(app, env, path, { token: await token(as) });
const post = async (path: string, body: unknown, as: string) =>
  request(app, env, path, { token: await token(as), method: "POST", body: JSON.stringify(body) });

const AI_MEMO = {
  summary: "この週は4日学習し、課題に1件合格しました。",
  observations: ["4日学習しました", "人に回った提出が1件あります"],
  suggestedAction: "message",
  actionReason: "人に回った提出があるためです。",
  messageDraft: "先週もおつかれさまでした。詰まったら気軽に相談してください。",
};
const answer = (output: unknown, stopReason: "end_turn" | "refusal" = "end_turn") => ({
  text: typeof output === "string" ? output : JSON.stringify(output),
  stopReason,
  model: "memo-model",
  usage: { inputTokens: 10, outputTokens: 5, cacheReadInputTokens: 0, cacheCreationInputTokens: 0 },
});

beforeEach(async () => {
  database = sqliteD1();
  env = { DB: database.binding, AUTH_JWT_SECRET: SECRET } as Env;
  db = getDb(env);
  app = mountTestApp(env, mentorMemosRoute).app;
  complete.mockReset();
  await db.batch([
    db.insert(tenants).values([{ id: "ses", name: "SES" }]),
    db.insert(profiles).values([
      {
        id: "learner",
        displayName: "山田 太郎",
        email: "taro@example.test",
        role: "student",
      },
      { id: "peer", displayName: "無効な受講者", role: "student", disabled: true },
      { id: "late", displayName: "今週から始めた受講者", role: "student" },
      { id: "teacher", displayName: "担当講師", role: "admin" },
      { id: "teacher2", displayName: "別の講師", role: "admin" },
      { id: "admin", displayName: "管理者", role: "admin" },
    ]),
    db.insert(stages).values({
      id: "stage",
      slug: "dev-env-basics",
      title: "開発環境",
      format: 2,
    }),
    db.insert(sections).values({ id: "unit", stageId: "stage", title: "入口" }),
    db.insert(tasks).values({
      id: "practice",
      sectionId: "unit",
      title: "はじめてのページ",
      kind: "basic",
      pattern: "page",
      skills: { uses: [], assesses: ["html"] },
      estimatedMinutes: 10,
      order: 0,
      contentHash: HASH,
      definition: "{}",
      bundle: "{}",
    }),
    db.insert(skills).values({ id: "html", title: "HTML" }),
    db.insert(enrollments).values([
      {
        userId: "learner",
        stageId: "stage",
        status: "active",
        enrolledAt: new Date("2026-09-28T00:00:00Z"),
      },
      {
        userId: "peer",
        stageId: "stage",
        status: "active",
        enrolledAt: new Date("2026-09-28T00:00:00Z"),
      },
      {
        userId: "late",
        stageId: "stage",
        status: "active",
        enrolledAt: new Date("2026-10-13T00:00:00Z"),
      },
    ]),
  ]);
  await db.update(stages).set({ status: "published" }).where(eq(stages.id, "stage"));
});
afterEach(() => database.sqlite.close());

/** 週の中と外に、材料になる記録を置く。 */
async function seedWeek() {
  const at = (iso: string) => new Date(iso);
  await db.insert(studyActivity).values([
    {
      userId: "learner",
      date: "2026-10-06",
      watchedSec: 600,
      completedLessons: 2,
    },
    { userId: "learner", date: "2026-10-08", watchedSec: 0, completedLessons: 1 },
    {
      userId: "learner",
      date: "2026-10-12",
      watchedSec: 999,
      completedLessons: 9,
    },
  ]);
  const base = {
    studentId: "learner",
    taskId: "practice",
    taskContentHash: HASH,
    taskKind: "basic",
    stageTitle: "開発環境",
    assignmentTitle: "はじめてのページ",
    code: "",
  };
  await db.insert(submissions).values([
    { ...base, id: "old", submissionMode: "submit", submittedAt: at("2026-10-01T00:00:00Z") },
    {
      ...base,
      id: "s1",
      submissionMode: "submit",
      submittedAt: at("2026-10-07T01:00:00Z"),
      supportLog: [{ kind: "hint", at: "2026-10-07T00:30:00.000Z" }],
    },
    {
      ...base,
      id: "s2",
      submissionMode: "consult",
      submittedAt: at("2026-10-09T01:00:00Z"),
      // 前の試行の支援が繰り返し載っても 1 件に数える。
      supportLog: [{ kind: "hint", at: "2026-10-07T00:30:00.000Z" }],
    },
  ]);
  await db.insert(aiReviews).values({
    submissionId: "s1",
    taskId: "practice",
    taskContentHash: HASH,
    taskKind: "basic",
    outcome: "escalated",
    routeReasons: ["rubric-unmet"],
    rubricResults: [
      {
        id: "naming",
        criterion: "関数名が戻り値の意味を表している",
        required: true,
        rule: true,
        result: "unmet",
        evidence: [],
        note: "",
      },
    ],
    findings: [
      {
        file: "index.js",
        startLine: 1,
        endLine: 1,
        severity: "major",
        comment: "見出しの階層が飛んでいます",
      },
    ],
    promptVersion: "t",
    thresholdVersion: "t",
    disposition: "applied",
    appliedAt: at("2026-10-07T02:00:00Z"),
    createdAt: at("2026-10-07T02:00:00Z"),
  });
  await db.insert(submissionReviews).values({
    submissionId: "s1",
    source: "human",
    verdict: "resubmit",
    notes: "直してください",
    createdAt: at("2026-10-08T00:00:00Z"),
  });
  await db.insert(taskProgress).values({
    userId: "learner",
    taskId: "practice",
    status: "passed",
    contentHash: HASH,
    updatedAt: at("2026-10-08T03:00:00Z"),
    passedAt: at("2026-10-08T03:00:00Z"),
  });
  await db.insert(skillEvidence).values([
    {
      userId: "learner",
      skillId: "html",
      level: "supported",
      submissionId: "old",
      assisted: true,
      createdAt: at("2026-10-01T00:00:00Z"),
    },
    {
      userId: "learner",
      skillId: "html",
      level: "independent",
      submissionId: "s1",
      assisted: false,
      createdAt: at("2026-10-08T03:00:00Z"),
    },
  ]);
  await db.insert(notifications).values([
    {
      id: "stumble:idle:learner:teacher:2026-10-01",
      userId: "teacher",
      type: "learner_stumble",
      payload: { learner_id: "learner", signal: "idle" },
      createdAt: at("2026-10-06T00:00:00Z"),
    },
    {
      id: "stumble:idle:peer:teacher:2026-10-01",
      userId: "teacher",
      type: "learner_stumble",
      payload: { learner_id: "peer", signal: "idle" },
      createdAt: at("2026-10-06T00:00:00Z"),
    },
    {
      id: "stumble:local:learner:teacher:2026-10-13",
      userId: "teacher",
      type: "learner_stumble",
      payload: { learner_id: "learner", signal: "local-failures" },
      createdAt: at("2026-10-13T00:00:00Z"),
    },
  ]);
  await db.insert(taskLocalRuns).values({
    userId: "learner",
    taskId: "practice",
    contentHash: HASH,
    failedRuns: 4,
    failureStreak: 4,
    streakStartedAt: at("2026-10-13T00:00:00Z"),
    lastOutcome: "failed",
    firstRunAt: at("2026-10-01T00:00:00Z"),
    lastRunAt: at("2026-10-13T01:00:00Z"),
  });
}

const memoRows = () => db.select().from(mentorMemos);

describe("週次の育成メモを積む (cron)", () => {
  it("前の週を、週の終わりまでに始めていた有効な受講者にだけ積む", async () => {
    expect(memoWeekOf("2026-10-14")).toBe(WEEK);
    expect(memoWeekOf("2026-10-12")).toBe(WEEK);
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(1);
    expect(await enqueueWeeklyMemos(db, new Date(NOW.getTime() + 15 * MIN))).toBe(0);
    const rows = await memoRows();
    expect(rows).toMatchObject([{ learnerId: "learner", weekStart: WEEK, state: "queued" }]);
  });

  it("割り当ての有無にかかわらず、有効な受講者には積む", async () => {
    await db.update(profiles).set({ disabled: false }).where(eq(profiles.id, "peer"));
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(2);
    expect((await memoRows()).map((row) => row.learnerId).sort()).toEqual(["learner", "peer"]);
  });

  it("週の途中で修了した受講者にも積む。週より前に修了した受講者には積まない", async () => {
    await db
      .update(enrollments)
      .set({ status: "completed", completedAt: new Date("2026-10-08T03:00:00Z") })
      .where(eq(enrollments.userId, "learner"));
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(1);
    await db.delete(mentorMemos);
    await db
      .update(enrollments)
      .set({ completedAt: new Date("2026-10-01T03:00:00Z") })
      .where(eq(enrollments.userId, "learner"));
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(0);
  });

  it("修了の時刻が無い登録は、その週に学習の記録があれば積む", async () => {
    await db
      .update(enrollments)
      .set({ status: "completed", completedAt: null })
      .where(eq(enrollments.userId, "learner"));
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(0);
    await db.insert(studyActivity).values({
      userId: "learner",
      date: "2026-10-07",
      watchedSec: 300,
      completedLessons: 1,
    });
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(1);
  });

  it("修了の時刻が無い登録は、その週に提出だけがあっても積む", async () => {
    await db
      .update(enrollments)
      .set({ status: "completed", completedAt: null })
      .where(eq(enrollments.userId, "learner"));
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(0);
    await db.insert(submissions).values({
      id: "only-submission",
      studentId: "learner",
      taskId: "practice",
      taskContentHash: HASH,
      taskKind: "basic",
      stageTitle: "開発環境",
      assignmentTitle: "はじめてのページ",
      code: "",
      submissionMode: "submit",
      submittedAt: new Date("2026-10-08T01:00:00Z"),
    });
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(1);
  });

  it("staff が無効でも受講者には積み、無効な受講者には積まない", async () => {
    await db.update(profiles).set({ disabled: true }).where(eq(profiles.id, "teacher"));
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(1);
    await db.delete(mentorMemos);
    await db.update(profiles).set({ disabled: true }).where(eq(profiles.id, "learner"));
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(0);
  });

  it("メモが 1 枚も無いテナントは前の週だけを積み、過去の週をまとめて作らない", async () => {
    await db
      .update(enrollments)
      .set({ enrolledAt: new Date("2026-08-01T00:00:00Z") })
      .where(eq(enrollments.userId, "learner"));
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(1);
    expect((await memoRows()).map((r) => r.weekStart)).toEqual([WEEK]);
  });

  it("cron が止まって積み損ねた週は、直近 4 週までさかのぼって積む", async () => {
    await db
      .update(enrollments)
      .set({ enrolledAt: new Date("2026-08-01T00:00:00Z") })
      .where(eq(enrollments.userId, "learner"));
    // 8/31 の週からメモを作っていた。そのあと cron が止まっていた。
    await db.insert(mentorMemos).values({
      learnerId: "learner",
      weekStart: "2026-08-31",
      state: "ready",
      nextAttemptAt: NOW,
    });
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(4);
    expect((await memoRows()).map((r) => r.weekStart).sort()).toEqual([
      "2026-08-31",
      "2026-09-14",
      "2026-09-21",
      "2026-09-28",
      WEEK,
    ]);
    expect(await enqueueWeeklyMemos(db, new Date(NOW.getTime() + 15 * MIN))).toBe(0);
  });

  it("テナントで最初にメモを作った週とそれより前には、さかのぼって積まない", async () => {
    await db
      .update(enrollments)
      .set({ enrolledAt: new Date("2026-08-01T00:00:00Z") })
      .where(eq(enrollments.userId, "learner"));
    // 9/21 の週に機能を入れた (この週のメモは別の受講者にだけある)。
    await db.insert(mentorMemos).values({
      learnerId: "late",
      weekStart: "2026-09-21",
      state: "ready",
      nextAttemptAt: NOW,
    });
    expect(await enqueueWeeklyMemos(db, NOW)).toBe(2);
    expect(
      (await memoRows())
        .filter((r) => r.learnerId === "learner")
        .map((r) => r.weekStart)
        .sort(),
    ).toEqual(["2026-09-28", WEEK]);
  });

  it("同じ受講者・週は一意 (同時に積んでも 2 枚にならない)", async () => {
    await enqueueWeeklyMemos(db, NOW);
    await expect(
      db.insert(mentorMemos).values({
        learnerId: "learner",
        weekStart: WEEK,
        nextAttemptAt: NOW,
      }),
    ).rejects.toThrow();
  });
});

describe("週次の育成メモを書く (cron)", () => {
  it("API キーが無ければ AI を呼ばず、週の材料から機械的な要約で確定する", async () => {
    await seedWeek();
    expect(await runMentorMemoCron(env, db, () => NOW.getTime())).toEqual(["fallback"]);
    expect(complete).not.toHaveBeenCalled();
    const [memo] = await memoRows();
    expect(memo).toMatchObject({
      state: "ready",
      source: "fallback",
      failure: "unavailable",
      promptVersion: MENTOR_MEMO_PROMPT_VERSION,
      suggestedAction: "message",
      leaseId: null,
    });
    expect(memo?.generatedAt).toEqual(NOW);
    expect(memo?.material).toMatchObject({
      week: { start: WEEK, end: "2026-10-11" },
      activity: { activeDays: 4, studyMinutes: 10, completedLessons: 3, submissions: 2 },
      passedTaskCount: 1,
      passedTasks: [{ title: "はじめてのページ", kind: "basic" }],
      skills: {
        counts: { supported: 0, independent: 1, retained: 0 },
        changed: [{ skill: "HTML", level: "independent" }],
      },
      stumbles: { idle: 1 },
      failureStreaks: [{ title: "はじめてのページ", streak: 4 }],
      support: { hint: 1, consult: 1 },
      reviews: {
        aiConfirmed: 0,
        aiEscalated: 1,
        escalationReasons: { "rubric-unmet": 1 },
        unmetCriteria: [{ criterion: "関数名が戻り値の意味を表している", count: 1 }],
        humanPass: 0,
        humanResubmit: 1,
      },
    });
    // 次の cron は書き直さない。
    expect(await runMentorMemoCron(env, db, () => NOW.getTime() + 15 * MIN)).toEqual([]);
  });

  it("AI の再提出と合格を分け、再提出の必須項目をメモに残す", async () => {
    await seedWeek();
    const [original] = await db.select().from(aiReviews);
    if (!original) throw new Error("AI の結果がありません");
    await db
      .update(aiReviews)
      .set({ outcome: "confirmed", proposedVerdict: "resubmit", routeReasons: [] })
      .where(eq(aiReviews.id, original.id));
    await db.insert(aiReviews).values({
      ...original,
      id: "legacy-ai-pass",
      submissionId: "s2",
      outcome: "confirmed",
      proposedVerdict: null,
      routeReasons: [],
      rubricResults: [],
    });
    expect(await runMentorMemoCron(env, db, () => NOW.getTime())).toEqual(["fallback"]);
    const [memo] = await memoRows();
    expect(memo?.material?.reviews).toMatchObject({
      aiConfirmed: 1,
      aiResubmitted: 1,
      aiEscalated: 0,
      escalationReasons: {},
      unmetCriteria: [{ criterion: "関数名が戻り値の意味を表している", count: 1 }],
    });
    expect(memo?.summary).toContain("AI が再提出にした提出が1件");
  });

  it("AI が書いたメモを残し、AI には名前・メール・コード・所見を渡さない", async () => {
    env.ANTHROPIC_API_KEY = "sk-test";
    env.MENTOR_MEMO_MODEL = "memo-model-setting";
    await seedWeek();
    complete.mockResolvedValue(answer(AI_MEMO));
    expect(await runMentorMemoCron(env, db, () => NOW.getTime())).toEqual(["ai"]);
    const [memo] = await memoRows();
    expect(memo).toMatchObject({
      source: "ai",
      failure: null,
      model: "memo-model",
      summary: AI_MEMO.summary,
      suggestedAction: "message",
      messageDraft: AI_MEMO.messageDraft,
    });
    const args = complete.mock.calls[0]?.[0];
    expect(args?.model).toBe("memo-model-setting");
    const sent = JSON.stringify({ system: args?.system, messages: args?.messages });
    expect(sent).not.toContain("山田");
    expect(sent).not.toContain("taro@example.test");
    expect(sent).not.toContain("見出しの階層が飛んでいます");
    expect(sent).not.toContain("learner");
    expect(sent).toContain("関数名が戻り値の意味を表している");
  });

  it("時間切れは次の cron でやり直し、最後は機械的な要約で確定する", async () => {
    env.ANTHROPIC_API_KEY = "sk-test";
    const timeout = Object.assign(new Error("timed out"), { name: "TimeoutError" });
    complete.mockRejectedValue(timeout);
    let at = NOW.getTime();
    for (let i = 1; i < MAX_MEMO_ATTEMPTS; i++) {
      expect(await runMentorMemoCron(env, db, () => at)).toEqual(["retry"]);
      const [memo] = await memoRows();
      expect(memo).toMatchObject({ state: "queued", attempts: i, leaseId: null });
      expect(memo?.lastError).toContain("timeout");
      // 次の試行の時刻まではリースを取らない。
      expect(await runMentorMemoCron(env, db, () => at + MIN)).toEqual([]);
      at += 15 * MIN;
    }
    expect(await runMentorMemoCron(env, db, () => at)).toEqual(["fallback"]);
    expect((await memoRows())[0]).toMatchObject({
      state: "ready",
      source: "fallback",
      failure: "timeout",
      attempts: MAX_MEMO_ATTEMPTS,
    });
    expect(complete).toHaveBeenCalledTimes(MAX_MEMO_ATTEMPTS);
  });

  it("形の誤り・拒否はやり直さずに機械的な要約で確定する", async () => {
    env.ANTHROPIC_API_KEY = "sk-test";
    complete.mockResolvedValueOnce(answer({ ...AI_MEMO, suggestedAction: "call" }));
    expect(await runMentorMemoCron(env, db, () => NOW.getTime())).toEqual(["fallback"]);
    expect((await memoRows())[0]).toMatchObject({ source: "fallback", failure: "invalid-format" });

    await db.delete(mentorMemos);
    complete.mockResolvedValueOnce(answer("", "refusal"));
    expect(await runMentorMemoCron(env, db, () => NOW.getTime())).toEqual(["fallback"]);
    expect((await memoRows())[0]).toMatchObject({ source: "fallback", failure: "refusal" });
  });

  it("週が閉じてもすぐには書かず、猶予の間に届いた提出の支援を前の週に数えてから書く", async () => {
    // 月曜 09:00 (日本時間)。前の週は閉じたが、日曜に使った支援がまだ届いていない。
    const monday = new Date("2026-10-12T00:00:00Z");
    expect(await runMentorMemoCron(env, db, () => monday.getTime())).toEqual([]);
    expect((await memoRows())[0]).toMatchObject({ weekStart: WEEK, state: "queued" });
    await db.insert(submissions).values({
      id: "late",
      studentId: "learner",
      taskId: "practice",
      taskContentHash: HASH,
      taskKind: "basic",
      stageTitle: "開発環境",
      assignmentTitle: "はじめてのページ",
      code: "",
      submissionMode: "submit",
      submittedAt: new Date("2026-10-12T02:00:00Z"),
      supportLog: [{ kind: "solution", at: "2026-10-11T10:00:00.000Z" }],
    });
    // 猶予 (週の終わりから 24 時間) の間は書かない。
    expect(await runMentorMemoCron(env, db, () => monday.getTime() + 14 * 3_600_000)).toEqual([]);
    // 火曜 00:01 (日本時間) を過ぎたら書く。
    expect(
      await runMentorMemoCron(env, db, () => new Date("2026-10-12T15:01:00Z").getTime()),
    ).toEqual(["fallback"]);
    expect((await memoRows())[0]?.material?.support).toMatchObject({ solution: 1 });
  });

  it("固定した開始点は受け取った週の支援に数え、提出に写った同じ受け取りとは重ねない", async () => {
    await db.insert(taskFixedStartUses).values({
      userId: "learner",
      taskId: "practice",
      contentHash: HASH,
      usedAt: new Date("2026-10-07T00:00:00Z"),
    });
    // 受け取ったあと、まだ提出していない。
    await runMentorMemoCron(env, db, () => NOW.getTime());
    expect((await memoRows())[0]?.material?.support).toEqual({ "fixed-start": 1 });

    // 提出すると、拡張の記録 (受け取りと時刻が少し違う) とサーバーの写しが支援に載る。
    await db.delete(mentorMemos);
    await db.insert(submissions).values({
      id: "with-fixed-start",
      studentId: "learner",
      taskId: "practice",
      taskContentHash: HASH,
      taskKind: "basic",
      stageTitle: "開発環境",
      assignmentTitle: "はじめてのページ",
      code: "",
      submissionMode: "submit",
      submittedAt: new Date("2026-10-08T00:00:00Z"),
      supportLog: [
        { kind: "fixed-start", at: "2026-10-07T00:00:04.000Z", detail: "固定した開始点から始めた" },
        { kind: "fixed-start", at: "2026-10-07T00:00:00.000Z" },
      ],
    });
    await runMentorMemoCron(env, db, () => NOW.getTime());
    expect((await memoRows())[0]?.material?.support).toEqual({ "fixed-start": 1 });
  });

  it("ヒント・解答例・解説を開いた記録は開いた週の支援に数え、提出に写った同じ記録とは重ねない", async () => {
    const open = (item: "hint" | "solution", level: number, at: string, contentHash = HASH) => ({
      userId: "learner",
      taskId: "practice",
      item,
      level,
      contentHash,
      privateHash: "b".repeat(64),
      afterPass: false,
      openedAt: new Date(at),
    });
    const opens = [
      // 前の週に開いた段は、この週には数えない。
      open("hint", 1, "2026-09-30T00:00:00Z"),
      open("hint", 2, "2026-10-06T00:00:00Z"),
      // 版を変えて開き直した同じ段は重ねない (段ごとに最初の 1 回)。
      open("hint", 2, "2026-10-07T00:00:00Z", "c".repeat(64)),
      open("solution", 0, "2026-10-08T00:00:00Z"),
    ];
    await db.insert(taskHelpOpens).values(opens);
    // 開いたあと、まだ提出していない。
    await runMentorMemoCron(env, db, () => NOW.getTime());
    expect((await memoRows())[0]?.material?.support).toEqual({ hint: 1, solution: 1 });

    // 提出すると、開いた記録の写し (`withRecordedHelp`) が支援に載る。
    await db.delete(mentorMemos);
    await db.insert(submissions).values({
      id: "with-help",
      studentId: "learner",
      taskId: "practice",
      taskContentHash: HASH,
      taskKind: "basic",
      stageTitle: "開発環境",
      assignmentTitle: "はじめてのページ",
      code: "",
      submissionMode: "submit",
      submittedAt: new Date("2026-10-09T00:00:00Z"),
      supportLog: helpSupportEvents(
        opens.map((o) => ({
          item: o.item,
          level: o.level,
          openedAt: o.openedAt,
          afterPass: o.afterPass,
        })),
      ),
    });
    await runMentorMemoCron(env, db, () => NOW.getTime());
    expect((await memoRows())[0]?.material?.support).toEqual({ hint: 1, solution: 1 });
  });

  it("週末に使った支援を週明けに提出しても、支援の時刻の週に数える (提出の数は提出の日時で数える)", async () => {
    await seedWeek();
    await db.insert(submissions).values({
      id: "monday",
      studentId: "learner",
      taskId: "practice",
      taskContentHash: HASH,
      taskKind: "basic",
      stageTitle: "開発環境",
      assignmentTitle: "はじめてのページ",
      code: "",
      submissionMode: "submit",
      submittedAt: new Date("2026-10-12T01:00:00Z"),
      supportLog: [
        // 日曜 19:00 (日本時間) に解答を開き、月曜に提出した。
        { kind: "solution", at: "2026-10-11T10:00:00.000Z" },
        // 前の試行と同じ支援は 1 件のまま。
        { kind: "hint", at: "2026-10-07T00:30:00.000Z" },
        // 次の週に使った支援は数えない。
        { kind: "instructor", at: "2026-10-11T16:00:00.000Z" },
      ],
    });
    await runMentorMemoCron(env, db, () => NOW.getTime());
    const [memo] = await memoRows();
    expect(memo?.material?.support).toEqual({ hint: 1, consult: 1, solution: 1 });
    expect(memo?.material?.activity).toMatchObject({ activeDays: 4, submissions: 2 });
  });

  it("材料を集められないまま試行の上限に達したら、作れなかったメモとして終える", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => undefined);
    database.sqlite.exec("drop table task_help_opens");
    let at = NOW.getTime();
    for (let i = 1; i < MAX_MEMO_ATTEMPTS; i++) {
      expect(await runMentorMemoCron(env, db, () => at)).toEqual(["retry"]);
      expect((await memoRows())[0]).toMatchObject({ state: "queued", attempts: i, leaseId: null });
      at += 15 * MIN;
    }
    expect(await runMentorMemoCron(env, db, () => at)).toEqual(["failed"]);
    const [memo] = await memoRows();
    expect(memo).toMatchObject({
      state: "failed",
      attempts: MAX_MEMO_ATTEMPTS,
      leaseId: null,
      summary: null,
    });
    expect(memo?.lastError).toContain("task_help_opens");
    // 終えたメモはもう取らない。
    expect(await runMentorMemoCron(env, db, () => at + 15 * MIN)).toEqual([]);
    // 講師の画面には「作れなかった」として出し、対応は受け付けない。
    const res = await get(`/api/mentor-memos?week=${WEEK}`, "teacher");
    const body = await json<{ memos: MentorMemoView[] }>(res);
    expect(body.memos).toMatchObject([{ state: "failed", summary: null }]);
    const acted = await post(`/api/mentor-memos/${memo?.id}/actions`, { kind: "watch" }, "teacher");
    expect(acted.status).toBe(409);
    log.mockRestore();
  });

  it("処理の途中で止まった試行が上限を超えたら、材料を集め直さずに作れなかったメモとして終える", async () => {
    await enqueueWeeklyMemos(db, NOW);
    // リースを取ったまま Worker が止まり、期限が切れた試行が続いた。
    await db.update(mentorMemos).set({
      attempts: MAX_MEMO_ATTEMPTS,
      leaseId: "lost",
      leaseUntil: new Date(NOW.getTime() - MIN),
    });
    expect(await runMentorMemoCron(env, db, () => NOW.getTime())).toEqual(["failed"]);
    expect((await memoRows())[0]).toMatchObject({ state: "failed", leaseId: null });
  });

  it("積んだあとに無効になった受講者のメモは書かずに消す", async () => {
    await enqueueWeeklyMemos(db, NOW);
    await db.update(profiles).set({ disabled: true }).where(eq(profiles.id, "learner"));
    expect(await runMentorMemoCron(env, db, () => NOW.getTime())).toEqual(["skipped"]);
    expect(await memoRows()).toEqual([]);
  });
});

describe("つまずきの知らせをメモの材料に載せる", () => {
  /** 木曜 12:00 (日本時間)。メモを書く週の中で、つまずきの検知を動かす。 */
  const IN_WEEK = new Date("2026-10-08T03:00:00Z");
  afterEach(() => vi.useRealTimers());

  async function stumbleInWeek() {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(IN_WEEK);
    await notifyStumbles(db, IN_WEEK);
    vi.useRealTimers();
  }
  const keepActive = () =>
    db.insert(studyActivity).values({ userId: "learner", date: "2026-10-07", watchedSec: 60 });
  async function escalated(id: string, hoursAgo: number) {
    const at = new Date(IN_WEEK.getTime() - hoursAgo * 3_600_000);
    await db.insert(submissions).values({
      id,
      studentId: "learner",
      taskId: "practice",
      taskContentHash: HASH,
      taskKind: "basic",
      submissionMode: "submit",
      stageTitle: "開発環境",
      assignmentTitle: "はじめてのページ",
      code: "",
      submittedAt: at,
    });
    await db.insert(aiReviews).values({
      submissionId: id,
      taskId: "practice",
      taskContentHash: HASH,
      taskKind: "basic",
      outcome: "escalated",
      routeReasons: ["rubric-unmet"],
      promptVersion: "t",
      thresholdVersion: "t",
      disposition: "applied",
      appliedAt: at,
      createdAt: at,
    });
  }

  const setups: Record<string, () => Promise<unknown>> = {
    "local-failures": async () => {
      await keepActive();
      await db.insert(taskLocalRuns).values({
        userId: "learner",
        taskId: "practice",
        contentHash: HASH,
        failedRuns: 5,
        failureStreak: 5,
        streakStartedAt: new Date(IN_WEEK.getTime() - 2 * 3_600_000),
        lastOutcome: "failed",
        firstRunAt: new Date(IN_WEEK.getTime() - 2 * 3_600_000),
        lastRunAt: new Date(IN_WEEK.getTime() - MIN),
      });
    },
    // 最後の学習は 10/2 (金)。月・火・水と記録がない。
    idle: () =>
      db.insert(studyActivity).values({ userId: "learner", date: "2026-10-02", watchedSec: 60 }),
    "assessment-b": async () => {
      await keepActive();
      await db.insert(submissions).values({
        id: "b",
        studentId: "learner",
        taskId: "practice",
        taskContentHash: HASH,
        taskKind: "assessment-b",
        submissionMode: "submit",
        stageTitle: "開発環境",
        assignmentTitle: "確認B",
        code: "",
        verdict: "resubmit",
        status: "resubmit",
        submittedAt: new Date(IN_WEEK.getTime() - 3 * 3_600_000),
        reviewedAt: new Date(IN_WEEK.getTime() - 3_600_000),
      });
    },
    "review-escalations": async () => {
      await keepActive();
      for (const [i, id] of ["e1", "e2", "e3"].entries()) await escalated(id, 10 - i);
    },
    "hints-exhausted": async () => {
      await keepActive();
      await db
        .update(tasks)
        .set({
          definition: JSON.stringify({ support: { hintLevels: 2, solutionUnlock: "after-hints" } }),
        })
        .where(eq(tasks.id, "practice"));
      await db.insert(taskHelpOpens).values(
        [1, 2].map((level) => ({
          userId: "learner",
          taskId: "practice",
          item: "hint" as const,
          level,
          contentHash: HASH,
          privateHash: HASH,
          openedAt: new Date(IN_WEEK.getTime() - (3 - level) * 3_600_000),
        })),
      );
    },
  };

  it.each(Object.keys(setups))("%s の知らせが材料に載る", async (signal) => {
    await setups[signal]?.();
    await stumbleInWeek();
    const sent = await db
      .select()
      .from(notifications)
      .where(eq(notifications.type, "learner_stumble"));
    expect(sent.map((n) => n.userId).sort()).toEqual(["admin", "teacher", "teacher2"]);
    expect(new Set(sent.map((n) => n.payload.signal))).toEqual(new Set([signal]));
    await runMentorMemoCron(env, db, () => NOW.getTime());
    expect((await memoRows())[0]?.material?.stumbles).toEqual({ [signal]: 1 });
  });

  it("同じ受講者・同じ種類・同じ鍵のつまずきを staff 2 人に知らせても、材料では 1 回と数える", async () => {
    const key = "2026-10-06";
    const at = new Date("2026-10-06T00:00:00Z");
    await db.insert(notifications).values([
      {
        id: `stumble:idle:learner:teacher:${key}`,
        userId: "teacher",
        type: "learner_stumble",
        payload: { learner_id: "learner", signal: "idle" },
        createdAt: at,
      },
      {
        id: `stumble:idle:learner:teacher2:${key}`,
        userId: "teacher2",
        type: "learner_stumble",
        payload: { learner_id: "learner", signal: "idle" },
        createdAt: at,
      },
    ]);
    const sent = await db
      .select({ userId: notifications.userId })
      .from(notifications)
      .where(eq(notifications.type, "learner_stumble"));
    expect(sent.map((row) => row.userId).sort()).toEqual(["teacher", "teacher2"]);
    const material = await collectMemoMaterial(
      db,
      { id: "learner", role: "student", name: "山田 太郎", email: "taro@example.test" },
      WEEK,
    );
    expect(material.stumbles).toEqual({ idle: 1 });
  });
});

describe("講師の画面 (GET /api/mentor-memos)", () => {
  type List = { week: string; weekEnd: string; memos: MentorMemoView[] };
  const list = async (as: string, query = "") => get(`/api/mentor-memos${query}`, as);

  beforeEach(async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(NOW);
    await seedWeek();
    await runMentorMemoCron(env, db, () => NOW.getTime());
  });
  afterEach(() => vi.useRealTimers());

  it("staff は受講者のメモを読み、既定は前の週", async () => {
    const res = await list("teacher");
    expect(res.status).toBe(200);
    const body = await json<List>(res);
    expect(body).toMatchObject({ week: WEEK, weekEnd: "2026-10-11" });
    expect(body.memos).toMatchObject([
      { learnerId: "learner", learnerName: "山田 太郎", state: "ready", source: "fallback" },
    ]);
    expect(body.memos[0]?.material?.reviews.aiEscalated).toBe(1);
    // リースや使用量など運用の列は返さない。
    expect(JSON.stringify(body)).not.toContain("leaseId");
    const other = await json<List>(await list("teacher", "?week=2026-09-28"));
    expect(other.memos).toEqual([]);
  });

  it("保存済みの材料にある旧種別や未知の種別は API と AI の入力から除く", async () => {
    database.sqlite.exec(`
      update mentor_memos
      set material = json_set(material, '$.support."ai-chat"', 3, '$.support.obsolete', 2)
    `);
    const [saved] = await memoRows();
    expect(saved?.material?.support).toMatchObject({ "ai-chat": 3, obsolete: 2 });
    if (!saved?.material) throw new Error("メモの材料がありません");

    const response = await list("teacher");
    expect(response.status).toBe(200);
    const { memos } = await json<List>(response);
    expect(memos[0]?.material?.support).toEqual({ hint: 1, consult: 1 });
    const prompt = JSON.stringify(buildMentorMemoPrompt(saved.material).messages);
    expect(prompt).toContain("hint");
    expect(prompt).not.toMatch(/ai-chat|obsolete/);
  });

  it("別の講師も同じメモを読み、受講者本人は読めない", async () => {
    const teacher = await json<List>(await list("teacher"));
    expect((await json<List>(await list("teacher2"))).memos).toEqual(teacher.memos);
    expect((await list("learner")).status).toBe(403);
    expect((await json<List>(await list("admin"))).memos).toEqual(teacher.memos);
  });

  it("週は月曜の日付だけを受け付ける", async () => {
    expect((await list("teacher", "?week=2026-10-06")).status).toBe(400);
    expect((await list("teacher", "?week=2026-13-01")).status).toBe(400);
  });
});

describe("講師の対応 (POST /api/mentor-memos/:id/actions)", () => {
  let memoId = "";
  beforeEach(async () => {
    await seedWeek();
    await runMentorMemoCron(env, db, () => NOW.getTime());
    memoId = (await memoRows())[0]?.id ?? "";
  });
  const act = (body: unknown, as = "teacher") =>
    post(`/api/mentor-memos/${memoId}/actions`, body, as);
  const learnerNotifications = () =>
    db
      .select()
      .from(notifications)
      .where(and(eq(notifications.userId, "learner"), eq(notifications.type, "mentor_message")));

  it("一言は受講者への通知になり、本文は講師が書いた文だけを送る", async () => {
    const res = await act({ kind: "message", message: "  先週もおつかれさまでした。  " });
    expect(res.status, await res.clone().text()).toBe(200);
    const { memo } = await json<{ memo: MentorMemoView }>(res);
    expect(memo.actions).toMatchObject([
      { kind: "message", by: "teacher", detail: "先週もおつかれさまでした。" },
    ]);
    expect(memo.handledAt).not.toBeNull();
    const sent = await learnerNotifications();
    expect(sent).toMatchObject([
      {
        title: "担当講師さんからの一言",
        body: "先週もおつかれさまでした。",
        payload: { from_id: "teacher" },
      },
    ]);
    expect(JSON.stringify(sent)).not.toContain("関数名");
  });

  it("管理者も一言を送れる", async () => {
    const res = await act({ kind: "message", message: "管理者からの声掛けです。" }, "admin");
    expect(res.status, await res.clone().text()).toBe(200);
    expect(await learnerNotifications()).toMatchObject([
      {
        title: "管理者さんからの一言",
        body: "管理者からの声掛けです。",
        payload: { from_id: "admin" },
      },
    ]);
  });

  it("廃止した対応の履歴を保持し、様子見を追記できる", async () => {
    const oldAction = { kind: "pace", by: "teacher", at: NOW.toISOString(), detail: "週28時間" };
    database.sqlite
      .prepare(
        "update mentor_memos set actions = ?, material = json_set(material, '$.pace', 1) where id = ?",
      )
      .run(JSON.stringify([oldAction]), memoId);
    expect((await act({ kind: "pace" })).status).toBe(400);
    const res = await act({ kind: "watch" }, "admin");
    expect(res.status, await res.clone().text()).toBe(200);
    const { memo } = await json<{ memo: MentorMemoView }>(res);
    expect(memo.actions).toMatchObject([oldAction, { kind: "watch", by: "admin" }]);
    expect(memo.actions[1]?.detail).toBeUndefined();
    expect(memo.material?.activity).toBeDefined();
    expect(memo.material).not.toHaveProperty("pace");
    expect(await learnerNotifications()).toEqual([]);
  });

  it("受講者は対応できず、空の一言と知らない対応は 400。別の講師は対応できる", async () => {
    expect((await act({ kind: "message", message: "x" }, "learner")).status).toBe(403);
    expect((await act({ kind: "message", message: "  " })).status).toBe(400);
    expect((await act({ kind: "message", message: "あ".repeat(501) })).status).toBe(400);
    expect((await act({ kind: "call" })).status).toBe(400);
    expect((await act({ kind: "message", message: "別の講師からです。" }, "teacher2")).status).toBe(
      200,
    );
    expect(await learnerNotifications()).toMatchObject([{ body: "別の講師からです。" }]);
  });

  it("作成中のメモには対応できない", async () => {
    await db.update(mentorMemos).set({ state: "queued" });
    expect((await act({ kind: "watch" })).status).toBe(409);
  });
});
