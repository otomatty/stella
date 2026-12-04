import { submissionFixture } from "@stella/shared/testing/task-submission";
import { eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getDb } from "../db/client.js";
import {
  auditLogs,
  enrollments,
  notifications,
  placementAttempts,
  placementOptions,
  placementQuestions,
  placementTests,
  profiles,
  sections,
  stages,
  stageUnlocks,
  submissions,
  taskLocalRuns,
  taskProblemResults,
  taskRevisions,
  tasks,
  tenants,
} from "../db/schema.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { placementRoute } from "./placement.js";
import { skillMapRoute, type SkillMapStagePayload } from "./skill-map.js";
import { submissionsRoute } from "./submissions.js";
import { tasksRoute } from "./tasks.js";

const LEARNER = "placement-learner";
const ROOT = "introduction";
const TARGET = "next-stage";
const PLACEMENT_PATH = `/api/placement/${TARGET}`;
const DAY_MS = 86_400_000;

const questions = Array.from({ length: 5 }, (_, order) => ({
  id: `q${order + 1}`,
  order,
  kind: "single" as const,
  prompt: `設問 ${order + 1}`,
  body: "設問の本文",
  points: 1,
  options: [
    { id: `q${order + 1}-a`, label: "選択肢 A", order: 0 },
    { id: `q${order + 1}-b`, label: "選択肢 B", order: 1 },
  ],
}));

function quizAnswers(score: number) {
  return questions.map(({ id, options }, index) => ({
    question_id: id,
    selected_option_ids: [options[index < score ? 0 : 1].id],
  }));
}

describe("飛び級テスト API", () => {
  let database: ReturnType<typeof sqliteD1>;
  let db: ReturnType<typeof getDb>;
  let api: ReturnType<typeof mountTestApp>;
  let token: string;
  let fixtures: Awaited<ReturnType<typeof taskFixtures>>;

  function taskFixtures() {
    return Promise.all([
      submissionFixture({ id: `${ROOT}/unit/first` }),
      submissionFixture({ id: `${ROOT}/unit/second` }),
      submissionFixture({ id: `${ROOT}/unit/unrelated` }),
    ]);
  }

  beforeEach(async () => {
    database = sqliteD1();
    const env = {
      DB: database.binding,
      AUTH_JWT_SECRET: "placement-test-secret",
      ANTHROPIC_API_KEY: "",
      ALLOWED_ORIGINS: "http://localhost:5173",
    };
    db = getDb(env);
    api = mountTestApp(env, placementRoute, skillMapRoute, submissionsRoute, tasksRoute);
    token = await signAccessToken(env.AUTH_JWT_SECRET, LEARNER, "learner@example.com");
    fixtures = await taskFixtures();
    const taskRows = fixtures.map(({ bundle }, order) => ({
      id: bundle.manifest.id,
      sectionId: "intro-unit",
      title: bundle.manifest.title,
      kind: bundle.manifest.kind,
      pattern: "page",
      skills: { uses: [], assesses: [] },
      estimatedMinutes: 10,
      order,
      contentHash: bundle.contentHash,
      definition: JSON.stringify({ problems: bundle.manifest.problems }),
      bundle: JSON.stringify(bundle),
    }));
    await db.batch([
      db.insert(tenants).values({ id: "ses", name: "テスト" }),
      db.insert(profiles).values({ id: LEARNER, displayName: "受講者", role: "student" }),
      db.insert(stages).values([
        { id: ROOT, slug: ROOT, title: "前提ステージ", status: "published", format: 2 },
        {
          id: TARGET,
          slug: TARGET,
          title: "飛び級先",
          status: "published",
          format: 2,
          prerequisites: JSON.stringify([ROOT]),
        },
      ]),
      db.insert(sections).values({ id: "intro-unit", stageId: ROOT, title: "単元" }),
      db.insert(tasks).values(taskRows),
      db.insert(taskRevisions).values(
        taskRows.map(({ id, contentHash, definition, bundle }) => ({
          taskId: id,
          contentHash,
          definition,
          bundle,
        })),
      ),
      db.insert(placementTests).values({
        stageId: TARGET,
        passRate: 0.8,
        contentHash: "quiz-fixture",
        problems: fixtures.slice(0, 2).map(({ input }) => ({
          task_id: input.taskId,
          problem_id: "page",
        })),
      }),
      db.insert(placementQuestions).values(
        questions.map(({ options: _options, ...question }) => ({
          ...question,
          stageId: TARGET,
        })),
      ),
      db
        .insert(placementOptions)
        .values(
          questions.flatMap(({ id, options }) =>
            options.map((option) => ({ ...option, questionId: id, isCorrect: option.order === 0 })),
          ),
        ),
    ]);
  });

  afterEach(() => database.sqlite.close());

  function get(path = PLACEMENT_PATH) {
    return request(api.app, api.env, path, { token });
  }

  function post(path: string, body: unknown) {
    return request(api.app, api.env, path, { method: "POST", token, body: JSON.stringify(body) });
  }

  function quiz(answers = quizAnswers(4)) {
    return post(`${PLACEMENT_PATH}/quiz`, { answers });
  }

  async function stageState(stageId: string) {
    const response = await get("/api/skill-map/mine");
    expect(response.status).toBe(200);
    const { skill_map } = await json<{ skill_map: { stages: SkillMapStagePayload[] } }>(response);
    return skill_map.stages.find(({ id }) => id === stageId)?.state;
  }

  it("前提をクリアしてロックが外れたステージの受験を拒否する", async () => {
    await db.insert(enrollments).values({ userId: LEARNER, stageId: ROOT, status: "completed" });
    expect(await stageState(TARGET)).toBe("unlocked");
    expect((await get()).status).toBe(400);
  });

  it("割り当てが無くて見えないステージの受験を拒否する", async () => {
    await db.update(stages).set({ audience: "granted" }).where(eq(stages.id, TARGET));
    expect(await stageState(TARGET)).toBeUndefined();
    expect((await get()).status).toBe(400);
  });

  it("飛び級テストの設定が無いロック中のステージを拒否する", async () => {
    await db.delete(placementTests).where(eq(placementTests.stageId, TARGET));
    expect(await stageState(TARGET)).toBe("locked");
    expect((await get()).status).toBe(400);
  });

  it("見えている開発ラボGのロック中のステージでも受験を拒否する", async () => {
    await db.update(stages).set({ category: "開発ラボG" }).where(eq(stages.id, TARGET));
    const map = await get("/api/skill-map/mine?tiers=7");
    expect(map.status).toBe(200);
    expect(await map.json()).toMatchObject({
      skill_map: {
        stages: expect.arrayContaining([
          expect.objectContaining({ id: TARGET, state: "locked", visibility: "full" }),
        ]),
      },
    });
    expect((await get()).status).toBe(400);
  });

  it("受験可能なステージは設問と選択肢だけを配信する", async () => {
    const response = await get();
    expect(response.status).toBe(200);
    // 設問と選択肢も完全一致させ、正解フラグや解説の追加を検出する。
    expect(await response.json()).toEqual({ available: true, pass_rate: 0.8, questions });
  });

  it("合格ラインちょうどでコード問題を案内し、同じ受験を二重に作らない", async () => {
    const response = await quiz();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      status: "code",
      passed: true,
      quiz_score: 4,
      quiz_max: 5,
      problems: fixtures.slice(0, 2).map(({ bundle, input }) => ({
        task_id: input.taskId,
        problem_id: input.problemId,
        title: bundle.manifest.problems[0].title,
        passed: false,
      })),
    });
    expect((await quiz()).status).toBe(409);
    expect(await db.select().from(placementAttempts)).toMatchObject([
      { userId: LEARNER, stageId: TARGET, status: "code", quizScore: 4 },
    ]);
  });

  it("合格ライン未満なら不合格となり、24時間が経過するまで再受験を拒否する", async () => {
    const response = await quiz(quizAnswers(3));
    expect(response.status).toBe(200);
    const [failed] = await db.select().from(placementAttempts);
    expect(failed).toMatchObject({ status: "failed", quizScore: 3, finishedAt: expect.any(Date) });
    if (!failed.finishedAt) throw new Error("受験終了時刻がありません");
    expect(await response.json()).toEqual({
      status: "failed",
      passed: false,
      quiz_score: 3,
      quiz_max: 5,
      retry_at: new Date(failed.finishedAt.getTime() + DAY_MS).toISOString(),
    });
    expect((await quiz()).status).toBe(409);
    await db
      .update(placementAttempts)
      .set({
        startedAt: new Date(failed.startedAt.getTime() - DAY_MS),
        finishedAt: new Date(failed.finishedAt.getTime() - DAY_MS),
      })
      .where(eq(placementAttempts.id, failed.id));
    const retry = await quiz();
    expect(retry.status).toBe(200);
    expect(await retry.json()).toMatchObject({ status: "code" });
    expect(await db.select().from(placementAttempts)).toHaveLength(2);
  });

  it("未回答の設問や存在しない選択肢があれば受験を記録しない", async () => {
    expect((await quiz(quizAnswers(5).slice(1))).status).toBe(400);
    const answers = quizAnswers(5);
    answers[0].selected_option_ids = ["missing-option"];
    expect((await quiz(answers)).status).toBe(400);
    expect(await db.select().from(placementAttempts)).toEqual([]);
  });

  it("コード問題を重複なく数え、全問で飛び級先だけを解放する", async () => {
    const [first, second, unrelated] = fixtures;
    const bundlePath = (id: string) => `/api/tasks/bundle?taskId=${id}&extension=0.21.0`;
    expect((await get(bundlePath(first.input.taskId))).status).toBe(404);
    expect((await quiz()).status).toBe(200);
    for (const { input } of [first, second]) {
      const response = await get(bundlePath(input.taskId));
      expect(response.status).toBe(200);
      expect(await response.json()).toMatchObject({ bundle: { manifest: { id: input.taskId } } });
    }
    expect((await get(bundlePath(unrelated.input.taskId))).status).toBe(404);

    for (let attempt = 0; attempt < 2; attempt++) {
      const response = await post("/api/submissions", first.input);
      expect(response.status, await response.clone().text()).toBe(201);
    }
    expect(await db.select().from(placementAttempts)).toMatchObject([
      { status: "code", passedProblems: [`${first.input.taskId}#page`] },
    ]);
    expect(await stageState(TARGET)).toBe("locked");
    expect(await db.select().from(stageUnlocks)).toEqual([]);
    expect(await db.select().from(auditLogs)).toEqual([]);
    expect(await db.select().from(notifications)).toEqual([]);

    const response = await post("/api/submissions", second.input);
    expect(response.status, await response.clone().text()).toBe(201);
    expect(await db.select().from(placementAttempts)).toMatchObject([
      {
        status: "passed",
        passedProblems: [`${first.input.taskId}#page`, `${second.input.taskId}#page`],
      },
    ]);
    expect(await db.select().from(stageUnlocks)).toMatchObject([
      { userId: LEARNER, stageId: TARGET, via: "placement" },
    ]);
    expect(await db.select().from(auditLogs)).toMatchObject([
      { actorId: LEARNER, action: "placement_pass", targetId: TARGET },
    ]);
    expect(await db.select().from(notifications)).toMatchObject([
      { userId: LEARNER, type: "placement_passed" },
    ]);
    expect(await db.select().from(taskProblemResults)).toEqual([]);
    expect(await db.select().from(submissions)).toEqual([]);
    expect(await db.select().from(enrollments)).toEqual([]);
    expect(await stageState(TARGET)).toBe("unlocked");
    expect(await stageState(ROOT)).toBe("unlocked");
  });

  it("コード問題の手元実行結果を受け付け、通常の実行記録には書き込まない", async () => {
    expect((await quiz()).status).toBe(200);
    const { taskId, contentHash } = fixtures[0].input;
    for (const [path, outcome] of [
      ["local-result", "passed"],
      ["local-runs", "failed"],
    ]) {
      const response = await post(`/api/tasks/${path}`, { taskId, contentHash, outcome });
      expect(response.ok, await response.clone().text()).toBe(true);
    }
    expect(await db.select().from(taskLocalRuns)).toEqual([]);
  });
});
