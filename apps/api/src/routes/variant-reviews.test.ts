import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { and, eq } from "drizzle-orm";
import type { TaskSummary } from "@stella/shared/tasks/catalog";
import type { TaskKind } from "@stella/shared/tasks/manifest";
import type { TaskSupportRecord } from "@stella/shared/tasks/support-record";
import { submissionFixture } from "@stella/shared/testing/task-submission";
import { getDb } from "../db/client.js";
import {
  contentUnits,
  enrollments,
  profiles,
  sections,
  skills,
  stages,
  submissions,
  taskPrivate,
  taskProgress,
  taskRevisions,
  tasks,
  tenants,
  variantReviews,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { taskCompletionCounts } from "../lib/task-completion.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { submissionsRoute } from "./submissions.js";
import { taskSupportRoute } from "./task-support.js";
import { tasksRoute } from "./tasks.js";
import { variantReviewsRoute } from "./variant-reviews.js";

const PARENT = "dev-env-basics/u01/page";
const variantId = (name: string) => `dev-env-basics/u01/${name}`;
const MARKER = "VARIANT_SECRET_MARKER_39";
const encode = (text: string) => Buffer.from(text).toString("base64");
const DEFINITION = JSON.stringify({
  submit: { explanation: false, debuggingRecord: false },
  skills: { assesses: ["html"] },
  support: { hintLevels: 0, solutionUnlock: "passed" },
});
describe("退役した類題 (#39)", () => {
  let database: ReturnType<typeof sqliteD1>;
  let env: Env;
  let db: ReturnType<typeof getDb>;
  const tokens: Record<string, string> = {};

  async function addTask(id: string, kind: TaskKind, order: number, variantOf: string | null) {
    const fixture = await submissionFixture({ id, kind });
    await db.batch([
      db.insert(tasks).values({
        id,
        sectionId: "unit",
        title: `課題 ${id}`,
        kind,
        pattern: "page",
        skills: { uses: [], assesses: ["html"] },
        estimatedMinutes: 30,
        order,
        contentHash: fixture.bundle.contentHash,
        definition: DEFINITION,
        bundle: JSON.stringify(fixture.bundle),
        lessonId: variantOf ? null : "task-lesson",
        variantOf,
      }),
      db.insert(taskRevisions).values({
        taskId: id,
        contentHash: fixture.bundle.contentHash,
        definition: DEFINITION,
        bundle: JSON.stringify(fixture.bundle),
      }),
      db.insert(taskPrivate).values({
        taskId: id,
        files: JSON.stringify({
          "solution/index.html": encode(MARKER),
          "explanation.md": encode(MARKER),
          "review.md": encode(MARKER),
          "hints.md": encode(""),
        }),
      }),
    ]);
    return fixture;
  }

  /** 合格の記録を直接入れる (提出と進捗)。`assisted` なら提出にヒントの支援を添える。 */
  async function recordPass(userId: string, taskId: string, at: Date, assisted: boolean) {
    const id = `pass-${userId}-${taskId}`;
    await db.batch([
      db.insert(submissions).values({
        id,
        studentId: userId,
        taskId,
        taskContentHash: "a".repeat(64),
        taskKind: "basic",
        submissionMode: "submit",
        supportLog: assisted
          ? [{ kind: "hint", at: at.toISOString(), detail: "ヒントを開いた" }]
          : [],
        assessedSkills: ["html"],
        stageTitle: "開発環境",
        assignmentTitle: taskId,
        code: "",
        verdict: "pass",
        status: "passed",
        submittedAt: at,
      }),
      db
        .insert(taskProgress)
        .values({
          userId,
          taskId,
          status: "passed",
          contentHash: "a".repeat(64),
          updatedAt: at,
          passedAt: at,
        })
        .onConflictDoUpdate({
          target: [taskProgress.userId, taskProgress.taskId],
          set: { status: "passed", updatedAt: at },
        }),
    ]);
    await db
      .update(taskProgress)
      .set({ passedAt: at })
      .where(and(eq(taskProgress.userId, userId), eq(taskProgress.taskId, taskId)));
    return id;
  }

  beforeEach(async () => {
    database = sqliteD1();
    env = {
      DB: database.binding,
      AUTH_JWT_SECRET: "test-secret",
      SUBMISSIONS_BUCKET: {
        put: vi.fn(async () => undefined),
        delete: vi.fn(async () => undefined),
      },
    } as unknown as Env;
    db = getDb(env);
    await db.batch([
      db.insert(tenants).values([{ id: "ses", name: "テスト" }]),
      db.insert(profiles).values([
        { id: "learner", displayName: "受講者", role: "student" },
        { id: "learner2", displayName: "受講者2", role: "student" },
        { id: "teacher", displayName: "講師", role: "admin" },
        { id: "outsider", displayName: "未受講の受講者", role: "student" },
      ]),
      db.insert(skills).values({ id: "html", title: "HTML" }),
      db.insert(stages).values({
        id: "stage",
        slug: "dev-env-basics",
        title: "開発環境",
        format: 2,
        status: "published",
        durationHours: 35,
      }),
      db.insert(sections).values({ id: "unit", stageId: "stage", title: "入口" }),
      db.insert(contentUnits).values({ sectionId: "unit", plannedHours: 3 }),
      db.insert(enrollments).values([
        { userId: "learner", stageId: "stage", status: "active" },
        { userId: "learner2", stageId: "stage", status: "active" },
      ]),
    ]);
    await addTask(PARENT, "basic", 0, null);
    await addTask(variantId("v-check-1"), "independent", 1, PARENT);
    for (const id of ["learner", "learner2", "teacher", "outsider"])
      tokens[id] = await signAccessToken("test-secret", id, `${id}@example.com`);
  });
  afterEach(() => {
    vi.useRealTimers();
    database.sqlite.close();
  });

  const app = () =>
    mountTestApp(env, tasksRoute, submissionsRoute, taskSupportRoute, variantReviewsRoute).app;
  const get = (path: string, as = "learner") => request(app(), env, path, { token: tokens[as] });
  const post = (path: string, body: unknown, as = "learner") =>
    request(app(), env, path, { method: "POST", token: tokens[as], body: JSON.stringify(body) });
  const bundleOf = (taskId: string, as = "learner") =>
    get(`/api/tasks/bundle?${new URLSearchParams({ taskId })}`, as);
  it("出題済みの退役した類題は、配布・ヘルプ・提出・手元の結果・一覧・支援の記録のどこからも返さない", async () => {
    const target = variantId("v-check-1");
    const fixture = await submissionFixture({ id: target, kind: "independent" });
    await db.insert(variantReviews).values({
      tenantId: "ses",
      userId: "learner",
      pattern: "page",
      step: 1,
      purpose: "day3",
      status: "issued",
      anchorAt: new Date("2026-09-28"),
      dueOn: "2026-10-01",
      variantTaskId: target,
      issuedAt: new Date("2026-10-01"),
    });
    expect((await bundleOf(target)).status).toBe(404);
    expect((await get(`/api/tasks/help?taskId=${encodeURIComponent(target)}`)).status).toBe(404);
    expect((await post("/api/tasks/help/open", { taskId: target, item: "solution" })).status).toBe(
      404,
    );
    expect(
      (await post("/api/tasks/local-result", { taskId: target, contentHash: "a".repeat(64) }))
        .status,
    ).toBe(404);
    const submitted = await post("/api/submissions", { ...fixture.input, support: [] });
    expect(submitted.status).toBe(404);
    expect(await db.select().from(submissions)).toEqual([]);
    await recordPass("learner", target, new Date("2026-10-01"), false);
    // ステージの課題一覧と、ステージの支援の記録には親の課題だけが並ぶ。
    const list = await json<{ tasks: TaskSummary[] }>(await get("/api/tasks/for-stage/stage"));
    expect(list.tasks.map((t) => t.id)).toEqual([PARENT]);
    const support = await json<{ tasks: TaskSupportRecord[] }>(
      await get("/api/task-support?stageId=stage"),
    );
    expect(support.tasks.map((t) => t.taskId)).toEqual([PARENT]);
    expect(JSON.stringify(list)).not.toContain(MARKER);
  });

  it("類題は修了の判定に数えない", async () => {
    const counts = await taskCompletionCounts(db, "stage", ["learner"]);
    expect(counts.total).toBe(1);
    await recordPass("learner", variantId("v-check-1"), new Date("2026-10-01"), false);
    expect((await taskCompletionCounts(db, "stage", ["learner"])).passed.get("learner")).toEqual(
      undefined,
    );
    await recordPass("learner", PARENT, new Date("2026-10-01"), false);
    expect((await taskCompletionCounts(db, "stage", ["learner"])).passed.get("learner")).toEqual(
      new Set([PARENT]),
    );
  });
});

it.each(["today", "stock"])("旧 GET /api/variant-reviews/%s に 410 を返す", async (route) => {
  const response = await variantReviewsRoute.request(`/api/variant-reviews/${route}`);
  expect(response.status).toBe(410);
  expect(await response.json()).toEqual({ error: "類題によるコードの復習は廃止されました" });
});
