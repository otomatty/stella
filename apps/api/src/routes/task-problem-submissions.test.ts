import * as reviewCompletion from "../lib/ai-review-completion.js";
import { processProblemStyleReviews } from "../lib/problem-style-review.js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { eq } from "drizzle-orm";
import {
  contentHash as hashBytes,
  type TaskSubmissionInput,
} from "@stella/shared/tasks/submission";
import { parseTaskManifest, type TaskManifest } from "@stella/shared/tasks/manifest";
import { PROBLEM_HASH_VERSION } from "@stella/shared/tasks/problems";
import type { TaskBundle, TaskSummary } from "@stella/shared/tasks/catalog";
import type { GradebookEntry, StageCompletion } from "@stella/shared/cms/types";
import { submissionFixture } from "@stella/shared/testing/task-submission";
import { getDb } from "../db/client.js";
import {
  aiReviewJobs,
  aiReviews,
  auditLogs,
  certificates,
  lessons,
  lessonProgress,
  enrollments,
  notifications,
  placementAttempts,
  placementOptions,
  placementQuestions,
  placementTests,
  profiles,
  resourceLocks,
  sections,
  skillEvidence,
  skills,
  stageUnlocks,
  stages,
  studyActivity,
  submissionReviews,
  submissions,
  taskLocalRuns,
  taskProblemResults,
  taskProgress,
  taskRefs,
  taskRevisions,
  tasks,
  tenants,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import * as stageAutoComplete from "../lib/stage-auto-complete.js";
import { loadPlacementTaskAttempts } from "../lib/placement.js";
import { countedProblemIds, submitTaskProblem } from "../lib/task-problem-submission.js";
import { reviewTaskSubmission } from "../lib/task-submission.js";
import * as taskSubmission from "../lib/task-submission.js";
import * as placementAccess from "../lib/placement-access.js";
import * as problemSubmission from "../lib/task-problem-submission.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { placementRoute } from "./placement.js";
import { skillMapRoute } from "./skill-map.js";
import { stageStartRoute } from "./stage-start.js";
import { submissionsRoute } from "./submissions.js";
import { taskManualCompletionRoute } from "./task-manual-completion.js";
import { collectMemoMaterial } from "../lib/mentor-memo.js";
import { readSubmissionFiles } from "../lib/task-submission.js";
import { loadPointsMine } from "../lib/points.js";
import { loadFocusCompletions, loadSkillProfileCountsByUser } from "../lib/skill-map-data.js";
import { taskCompletionCounts } from "../lib/task-completion.js";
import { readManualCompletion } from "../lib/task-manual-completion.js";
import { taskSubmissionLockId } from "../lib/task-submission.js";
import { tasksRoute } from "./tasks.js";
import { certificatesRoute } from "./certificates.js";
import { reviewDeskRoute } from "./review-desk.js";
import { lessonProgressRoute } from "./lesson-progress.js";

const STAGE_SLUG = "fixture-calculation";
const STAGE_TITLE = "計算の練習";
const TASK_ID = `${STAGE_SLUG}/u01/calc`;
const CURRENT = "a".repeat(64);
const PROBLEMS = [
  { id: "q01-add", title: "足す" },
  { id: "q02-sub", title: "引く" },
];

describe("合格に数える問題", () => {
  const rows = [
    { problemId: "q01-add", contentHash: "old", source: "manual" },
    { problemId: "q02-sub", contentHash: CURRENT, source: "tests" },
    { problemId: "q02-sub", contentHash: CURRENT, source: "tests" },
  ] as const;

  it("前の版の指紋がなければ今の版を数え、重複させない", () => {
    expect(countedProblemIds(rows, CURRENT, false)).toEqual(new Set(["q02-sub"]));
  });

  it("未合格の課題には指紋が一致する前の版の問題だけを引き継ぐ", () => {
    const version = (hashes: Record<string, string>) => ({
      hashes,
      files: new Set<string>(),
      owners: new Map<string, string>(),
    });
    const hashes = new Map([
      [CURRENT, version({ "q01-add": "a", q03: "b" })],
      ["old", version({ "q01-add": "a", q03: "c" })],
    ]);
    expect(
      countedProblemIds(
        [...rows, { problemId: "q03", contentHash: "old", source: "manual" }],
        CURRENT,
        false,
        hashes,
      ),
    ).toEqual(new Set(["q01-add", "q02-sub"]));
  });

  it("共有ファイルをたどり、各参照元を提出した版の指紋も比べる", () => {
    const files = new Set([
      "src/q1.ts",
      "src/q2.ts",
      "src/q3.ts",
      "helpers/bridge.ts",
      "helpers/cycle.ts",
    ]);
    const owners = new Map(["q1", "q2", "q3"].map((id) => [`src/${id}.ts`, id]));
    const distributedCode = {
      "helpers/bridge.ts": btoa('import "./cycle"; export { value } from "../src/q2";'),
      "helpers/cycle.ts": btoa('import "./bridge";'),
    };
    const revision = (q3: string) => ({
      files,
      owners,
      distributedCode,
      hashes: { q1: "same1", q2: "same2", q3 },
    });
    const versions = new Map([
      ["v1", revision("a")],
      ["v2", revision("a")],
      [CURRENT, revision("a")],
    ]);
    const saved = [
      {
        problemId: "q1",
        contentHash: "v1",
        path: "src/q1.ts",
        code: 'import "../helpers/bridge";',
        source: "tests",
      },
      {
        problemId: "q2",
        contentHash: "v2",
        path: "src/q2.ts",
        code: 'import "./q3";',
        source: "tests",
      },
      {
        problemId: "q3",
        contentHash: CURRENT,
        path: "src/q3.ts",
        code: "export {};",
        source: "tests",
      },
    ] as const;
    expect(countedProblemIds(saved, CURRENT, false, versions)).toEqual(new Set(["q1", "q2", "q3"]));
    expect(countedProblemIds([saved[0], saved[2]], CURRENT, false, versions)).toEqual(
      new Set(["q3"]),
    );
    versions.set("v2", revision("changed"));
    expect(countedProblemIds(saved, CURRENT, false, versions)).toEqual(new Set(["q3"]));
  });

  it("合格済みの課題は前の版の結果も数える", () => {
    expect(countedProblemIds(rows, CURRENT, true)).toEqual(new Set(["q01-add", "q02-sub"]));
  });
});

describe("問題の提出", () => {
  let database: ReturnType<typeof sqliteD1>;
  let env: Env;
  let db: ReturnType<typeof getDb>;
  let token: string;
  let otherToken: string;
  let instructorToken: string;
  let objects: Map<string, Uint8Array>;
  let plain: Awaited<ReturnType<typeof submissionFixture>>;

  beforeEach(async () => {
    database = sqliteD1();
    objects = new Map();
    env = {
      DB: database.binding,
      AUTH_JWT_SECRET: "test-secret",
      SUBMISSIONS_BUCKET: {
        put: vi.fn(async (key: string, data: Uint8Array) => {
          objects.set(key, data);
        }),
        get: vi.fn(async (key: string) => {
          const data = objects.get(key);
          return data ? { arrayBuffer: async () => data.buffer } : null;
        }),
        delete: vi.fn(async (keys: string | string[]) => {
          for (const key of typeof keys === "string" ? [keys] : keys) objects.delete(key);
        }),
      },
    } as unknown as Env;
    db = getDb(env);
    plain = await submissionFixture();
    const built = await problemBundle(CURRENT, PROBLEMS);
    await db.batch([
      db.insert(tenants).values({ id: "ses", name: "テスト" }),
      db.insert(profiles).values([
        { id: "learner", displayName: "受講者", role: "student" },
        { id: "teacher", displayName: "講師", role: "admin" },
        { id: "other", displayName: "他の受講者", role: "student" },
      ]),
      db.insert(stages).values({
        id: "stage",
        slug: STAGE_SLUG,
        title: STAGE_TITLE,
        format: 2,
        status: "published",
      }),
      db.insert(sections).values({ id: "unit", stageId: "stage", title: "計算" }),
      db.insert(enrollments).values({ userId: "learner", stageId: "stage", status: "active" }),
      db.insert(skills).values({ id: "calc", title: "計算" }),
      db.insert(tasks).values([
        {
          id: TASK_ID,
          sectionId: "unit",
          title: "計算",
          kind: "basic",
          pattern: "calc",
          skills: { uses: [], assesses: ["calc"] },
          estimatedMinutes: 20,
          order: 0,
          contentHash: CURRENT,
          definition: JSON.stringify(built.definition),
          bundle: JSON.stringify(built.bundle),
        },
        {
          id: plain.input.taskId,
          sectionId: "unit",
          title: "ページ",
          kind: "basic",
          pattern: "page",
          skills: { uses: [], assesses: [] },
          estimatedMinutes: 10,
          order: 1,
          contentHash: plain.bundle.contentHash,
          definition: JSON.stringify({
            submit: { explanation: true, debuggingRecord: false },
            skills: { assesses: [] },
          }),
          bundle: JSON.stringify(plain.bundle),
        },
      ]),
      db.insert(taskRevisions).values([
        {
          taskId: TASK_ID,
          contentHash: CURRENT,
          definition: JSON.stringify(built.definition),
          bundle: JSON.stringify(built.bundle),
        },
        {
          taskId: plain.input.taskId,
          contentHash: plain.bundle.contentHash,
          definition: JSON.stringify({
            submit: { explanation: true, debuggingRecord: false },
            skills: { assesses: [] },
          }),
          bundle: JSON.stringify(plain.bundle),
        },
      ]),
    ]);
    token = await signAccessToken("test-secret", "learner", "test@example.com");
    otherToken = await signAccessToken("test-secret", "other", "other@example.com");
    instructorToken = await signAccessToken("test-secret", "teacher", "teacher@example.com");
  });
  afterEach(() => database.sqlite.close());

  function app() {
    return mountTestApp(
      env,
      submissionsRoute,
      tasksRoute,
      taskManualCompletionRoute,
      certificatesRoute,
      reviewDeskRoute,
      lessonProgressRoute,
      placementRoute,
      skillMapRoute,
      stageStartRoute,
    ).app;
  }
  async function post(body: unknown, as = token) {
    return request(app(), env, "/api/submissions", {
      method: "POST",
      token: as,
      body: JSON.stringify(body),
    });
  }
  async function submitProblem(problemId: string, source?: string) {
    const response = await post(await problemInput(CURRENT, PROBLEMS, problemId, source));
    expect(response.status, await response.clone().text()).toBe(201);
    return json<{
      problemId: string;
      passedProblems: number;
      totalProblems: number;
      taskPassed: boolean;
    }>(response);
  }

  it.each(["accept", "fix", "unavailable", "matched"] as const)(
    "書き方の提出を問題単位で扱い、合格と管理者の変更を反映する (%s)",
    async (decision) => {
      const [first, second] = PROBLEMS;
      const problems = [{ ...first, style: [{ kind: "use" as const, target: "const" }] }, second];
      await useOriginalProblems(problems);
      const input = await problemInput(CURRENT, problems, first.id, "export let value = 1;");
      input.localResult.steps.push({
        id: "style",
        label: "書き方",
        status: "passed",
        durationMs: 0,
        summary: "ok",
      });
      input.localResult.style = [{ condition: 0, matched: decision === "matched", locations: [] }];
      const response = await post(input);
      expect(response.status, await response.clone().text()).toBe(201);
      const result = await json<{ styleAttemptId?: string; passedProblems: number }>(response);
      expect(result.passedProblems).toBe(decision === "matched" ? 1 : 0);
      const next = await post(await problemInput(CURRENT, problems, second.id));
      expect(next.status).toBe(201);
      expect(await next.json()).toMatchObject({ taskPassed: decision === "matched" });
      if (decision === "matched") {
        expect(await db.select().from(aiReviewJobs)).toEqual([]);
        return;
      }
      const id = result.styleAttemptId as string;
      expect(id).toBeTruthy();
      expect(await (await problemResults()).json()).toMatchObject({
        passedProblems: 1,
        problems: [{ styleStatus: "pending", firstPassedAt: null }, { status: "passed" }],
      });
      const provider = vi.spyOn(reviewCompletion, "callAiReview");
      if (decision !== "unavailable") {
        provider.mockImplementation(async (_env, prompt, _schema, parse) => {
          expect(prompt.messages[0].content[0].text).toContain("export let value = 1;");
          const output = parse(
            JSON.stringify({
              decision,
              reason: "書き方の確認結果",
              examples:
                decision === "fix"
                  ? [{ condition: 0, before: "let value = 1", after: "const value = 1" }]
                  : [],
            }),
          );
          if (!output) throw new Error("判定の形式が違います");
          return { ok: true, output, model: "fixture", provider: "anthropic", usage: {} };
        });
      }
      try {
        if (decision === "unavailable") {
          for (let i = 0; i < 2; i++) {
            expect(await processProblemStyleReviews(db, env, id)).toEqual(["retry"]);
            await db
              .update(aiReviewJobs)
              .set({ nextAttemptAt: new Date(0) })
              .where(eq(aiReviewJobs.submissionId, id));
          }
        }
        expect(await processProblemStyleReviews(db, env, id)).toEqual(["applied"]);
        expect(await (await problemResults()).json()).toMatchObject({
          taskPassed: decision !== "fix",
          passedProblems: decision === "fix" ? 1 : 2,
          problems: [{ styleStatus: decision }, { status: "passed" }],
        });
        const history = await request(
          app(),
          env,
          `/api/tasks/problem-style-history?taskId=${TASK_ID}&problemId=${first.id}`,
          { token },
        );
        expect(await history.json()).toMatchObject({
          rows: [{ status: decision, findings: [{ matched: false }] }],
        });
        if (decision !== "unavailable") {
          const override = await request(
            app(),
            env,
            `/api/submissions/problem-style-reviews/${id}`,
            {
              token: instructorToken,
              method: "PATCH",
              body: JSON.stringify({
                decision: decision === "fix" ? "accept" : "fix",
                reason: "管理者が確認しました",
              }),
            },
          );
          expect(override.status, await override.clone().text()).toBe(200);
          expect(await (await problemResults()).json()).toMatchObject({
            taskPassed: decision === "fix",
            passedProblems: decision === "fix" ? 2 : 1,
          });
        }
      } finally {
        provider.mockRestore();
      }
    },
  );

  describe("管理者の書き方の判定の上書き (accept)", () => {
    const [first, second] = PROBLEMS;
    const problems = [{ ...first, style: [{ kind: "use" as const, target: "const" }] }, second];
    async function reachFix() {
      const input = await problemInput(CURRENT, problems, first.id, "export let value = 1;");
      input.localResult.steps.push({
        id: "style",
        label: "書き方",
        status: "passed",
        durationMs: 0,
        summary: "ok",
      });
      input.localResult.style = [{ condition: 0, matched: false, locations: [] }];
      const response = await post(input);
      const { styleAttemptId } = await json<{ styleAttemptId: string }>(response);
      await post(await problemInput(CURRENT, problems, second.id));
      const provider = vi
        .spyOn(reviewCompletion, "callAiReview")
        .mockImplementation(async (_env, _prompt, _schema, parse) => {
          const output = parse(
            JSON.stringify({
              decision: "fix",
              reason: "書き方の確認結果",
              examples: [{ condition: 0, before: "let value = 1", after: "const value = 1" }],
            }),
          );
          if (!output) throw new Error("判定の形式が違います");
          return { ok: true, output, model: "fixture", provider: "anthropic", usage: {} };
        });
      try {
        expect(await processProblemStyleReviews(db, env, styleAttemptId)).toEqual(["applied"]);
      } finally {
        provider.mockRestore();
      }
      return styleAttemptId;
    }
    function accept(id: string) {
      return request(app(), env, `/api/submissions/problem-style-reviews/${id}`, {
        token: instructorToken,
        method: "PATCH",
        body: JSON.stringify({ decision: "accept", reason: "管理者が確認しました" }),
      });
    }

    it("合格の保存が一度混んでいても、やり直して課題を合格にする", async () => {
      await useOriginalProblems(problems);
      const id = await reachFix();
      const real = problemSubmission.completeCarriedProblemTask;
      const spy = vi
        .spyOn(problemSubmission, "completeCarriedProblemTask")
        .mockResolvedValueOnce("refresh")
        .mockImplementation(real);
      try {
        const response = await accept(id);
        expect(response.status, await response.clone().text()).toBe(200);
        expect(spy).toHaveBeenCalledTimes(2);
      } finally {
        spy.mockRestore();
      }
      expect(await (await problemResults()).json()).toMatchObject({ taskPassed: true });
    });

    it("保存できないときは 503 を返し、同じ判定の再保存で 409 にせず課題を合格にする", async () => {
      await useOriginalProblems(problems);
      const id = await reachFix();
      const spy = vi
        .spyOn(problemSubmission, "completeCarriedProblemTask")
        .mockResolvedValue("refresh");
      try {
        const failed = await accept(id);
        expect(failed.status).toBe(503);
      } finally {
        spy.mockRestore();
      }
      expect(await (await problemResults()).json()).toMatchObject({ taskPassed: false });
      const again = await accept(id);
      expect(again.status, await again.clone().text()).toBe(200);
      expect(await (await problemResults()).json()).toMatchObject({ taskPassed: true });
    });
  });

  it("確認だけの CI 問題は GitHub で照合が通ったときだけ空の提出を保存する", async () => {
    const [problem] = PROBLEMS.map((item) => ({
      ...item,
      check: true as const,
      statement: "公開先を確認する。",
    }));
    const checkPath = `tests/${problem.id}.checks.json`;
    const workflow = ".github/workflows/publish.yml";
    const original = await problemBundle(CURRENT, PROBLEMS);
    const manifest: TaskManifest = {
      ...original.bundle.manifest,
      runner: "ci-deploy",
      problems: [problem],
      submit: { files: [] },
      protected: [checkPath],
    };
    const manifestText = JSON.stringify(manifest);
    const checkText = JSON.stringify({ workflow });
    const files = {
      ".stella/task.json": Buffer.from(manifestText).toString("base64"),
      [checkPath]: Buffer.from(checkText).toString("base64"),
    };
    const bundle = JSON.stringify({ manifest, contentHash: CURRENT, files });
    const definition = JSON.stringify({
      ...original.definition,
      runner: manifest.runner,
      problems: [problem],
    });
    await db.batch([
      db.update(tasks).set({ definition, bundle }).where(eq(tasks.id, TASK_ID)),
      db.update(taskRevisions).set({ definition, bundle }).where(eq(taskRevisions.taskId, TASK_ID)),
    ]);

    const input = await problemInput(CURRENT, PROBLEMS, problem.id);
    input.files = [];
    input.protected = [
      {
        path: checkPath,
        bytes: Buffer.byteLength(checkText),
        sha256: await hashBytes(Buffer.from(checkText)),
      },
    ];
    const commit = "b".repeat(40);
    input.localResult = {
      ...input.localResult,
      runner: "ci-deploy",
      files: [],
      protected: input.protected,
      manifestSha256: await hashBytes(Buffer.from(manifestText)),
      ci: {
        runUrl: "https://github.com/yamada/sample/actions/runs/42",
        deployUrl: "https://yamada.github.io/sample/",
        commit,
      },
    };
    const run = {
      id: 42,
      head_sha: commit,
      path: workflow,
      status: "completed",
      conclusion: "success",
      repository: { full_name: "yamada/sample", private: false },
    };
    const fetchRun = vi.spyOn(globalThis, "fetch");
    try {
      fetchRun.mockResolvedValueOnce(
        Response.json({ ...run, path: ".github/workflows/another.yml" }),
      );
      const mismatch = await post(input);
      expect(mismatch.status).toBe(409);
      expect(await mismatch.text()).toContain("ci-mismatch");
      fetchRun.mockResolvedValueOnce(new Response(null, { status: 503 }));
      const unverified = await post(input);
      expect(unverified.status).toBe(503);
      expect(await unverified.text()).toContain("時間をおいて出し直してください");
      expect(await db.select().from(taskProblemResults)).toEqual([]);
      fetchRun.mockResolvedValueOnce(Response.json(run));
      const verified = await post(input);
      expect(verified.status, await verified.clone().text()).toBe(201);
      expect(fetchRun).toHaveBeenLastCalledWith(
        "https://api.github.com/repos/yamada/sample/actions/runs/42",
        expect.objectContaining({ redirect: "manual" }),
      );
      expect(await db.select().from(taskProblemResults)).toMatchObject([
        { problemId: problem.id, files: [], code: "", path: checkPath, source: "tests" },
      ]);
      expect(objects.size).toBe(0);
    } finally {
      fetchRun.mockRestore();
    }
  });

  it("フォルダー問題の提出を保存し、本人はファイルごとに読み返せる", async () => {
    const [first, second] = PROBLEMS;
    const problems = [{ ...first, folder: true as const }, second];
    const built = await problemBundle(CURRENT, problems);
    const definition = JSON.stringify(built.definition);
    const bundle = JSON.stringify(built.bundle);
    await db.batch([
      db.update(tasks).set({ definition, bundle }).where(eq(tasks.id, TASK_ID)),
      db.update(taskRevisions).set({ definition, bundle }).where(eq(taskRevisions.taskId, TASK_ID)),
    ]);
    const input = await problemInput(CURRENT, problems, first.id, undefined, built);
    const sources = [
      { path: `src/${first.id}/main.ts`, text: 'export { value } from "./nested/value";' },
      { path: `src/${first.id}/nested/value.ts`, text: "export const value = 1;" },
    ];
    input.files = sources.map(({ path, text }) => ({
      path,
      content: Buffer.from(text).toString("base64"),
    }));
    input.localResult.files = await Promise.all(
      sources.map(async ({ path, text }) => {
        const bytes = new TextEncoder().encode(text);
        return { path, bytes: bytes.length, sha256: await hashBytes(bytes) };
      }),
    );

    const outside = structuredClone(input);
    outside.files[0].path = second.id + ".ts";
    expect((await post(outside)).status).toBe(400);
    outside.files[0].path = `src/${second.id}.ts`;
    expect((await post(outside)).status).toBe(400);
    outside.mode = "consult";
    expect((await post(outside)).status).toBe(400);
    const oversized = structuredClone(input);
    oversized.files[0].content = Buffer.alloc(64 * 1024 + 1).toString("base64");
    expect((await post(oversized)).status).toBe(400);
    expect(await db.select().from(taskProblemResults)).toEqual([]);

    const response = await post(input);
    expect(response.status, await response.clone().text()).toBe(201);
    const saved = await db.select().from(taskProblemResults);
    expect(saved).toMatchObject([
      { problemId: first.id, path: `src/${first.id}`, code: "", files: input.files },
    ]);
    const catalog = await request(app(), env, "/api/tasks/for-stage/stage", { token });
    expect(catalog.status).toBe(200);
    const { tasks: summaries } = await json<{ tasks: TaskSummary[] }>(catalog);
    expect(summaries.find(({ id }) => id === TASK_ID)).toMatchObject({
      problem_items: [
        {
          id: first.id,
          state: "submitted",
          source: `src/${first.id}/`,
          resultSource: "tests",
          firstPassedAt: saved[0].firstPassedAt.toISOString(),
        },
        { id: second.id, state: "open" },
      ],
    });
    const url = `/api/tasks/problem-results?${new URLSearchParams({ taskId: TASK_ID, problemId: first.id })}`;
    expect(await (await request(app(), env, url, { token })).json()).toMatchObject({
      files: sources,
    });
    const empty = structuredClone(input);
    empty.files = [];
    empty.localResult.files = [];
    const resubmitted = await post(empty);
    expect(resubmitted.status, await resubmitted.clone().text()).toBe(201);
    expect(await (await request(app(), env, url, { token })).json()).toMatchObject({ files: [] });
  });

  it("問題つきの課題は全問を提出しても振り返りを共有しない", async () => {
    for (const problemId of ["q01-add", "q02-sub"]) {
      const input = await problemInput(CURRENT, PROBLEMS, problemId);
      Object.assign(input, { shareReflection: true });
      input.explanation = "共有する振り返り";
      const response = await post(input);
      expect(response.status, await response.clone().text()).toBe(201);
    }
    expect(
      await db.select({ shareReflection: submissions.shareReflection }).from(submissions),
    ).toEqual([{ shareReflection: false }]);
  });

  async function manual(
    problemIds?: string[],
    revoke = false,
    taskId = TASK_ID,
    as = instructorToken,
    reason = "別の学習環境で確認済み",
  ) {
    return request(app(), env, `/api/task-manual-completion${revoke ? "/revoke" : ""}`, {
      method: "POST",
      token: as,
      body: JSON.stringify({
        userId: "learner",
        stageId: "stage",
        items: [{ taskId, ...(problemIds ? { problemIds } : {}) }],
        reason,
      }),
    });
  }

  it.each([false, true])(
    "全問manualのあと本人が全問を解くと、合格を途切れさせずtestsと本人の合格日に置き換える (修了証あり=%s)",
    async (withCertificate) => {
      vi.useFakeTimers({ toFake: ["Date"] });
      try {
        const importedAt = new Date("2026-11-02T03:00:00Z");
        const solvedAt = new Date("2026-11-10T03:00:00Z");
        vi.setSystemTime(importedAt);
        if (withCertificate) {
          await db.insert(lessons).values({
            id: "replacement-lesson",
            sectionId: "unit",
            title: "架空の課題文",
            type: "text",
          });
          await db
            .update(stages)
            .set({ requireAllLessons: false, requireQuizPass: false, autoIssueCertificate: true })
            .where(eq(stages.id, "stage"));
          await manual(undefined, false, plain.input.taskId);
        }
        await manual();
        const beforeCertificates = await db.select().from(certificates);
        expect(beforeCertificates).toHaveLength(withCertificate ? 1 : 0);
        const observations: { status: unknown; passes: unknown }[] = [];
        const batch = database.binding.batch.bind(database.binding);
        database.binding.batch = async <T>(statements: D1PreparedStatement[]) => {
          const result = await batch<T>(statements);
          observations.push(
            database.sqlite
              .prepare(
                "select status, (select count(*) from submissions where task_id = ? and verdict = 'pass') as passes from task_progress where task_id = ?",
              )
              .get(TASK_ID, TASK_ID) as { status: unknown; passes: unknown },
          );
          return result;
        };
        vi.setSystemTime(solvedAt);
        // 修了後の書き込みを許すかは既存の認可の責務。ここでは確定処理の原子性を直接検証する。
        const replay = async (problemId: string) =>
          withCertificate
            ? submitTaskProblem(
                db,
                { id: "learner", role: "student", name: "架空の受講者", email: null },
                await problemInput(CURRENT, PROBLEMS, problemId),
                {
                  id: TASK_ID,
                  stageId: "stage",
                  stageTitle: "架空のステージ",
                  sectionTitle: "架空の単元",
                  contentHash: CURRENT,
                  stageSlug: STAGE_SLUG,
                  variantOf: null,
                  privateFiles: null,
                },
                (await problemBundle(CURRENT, PROBLEMS)).bundle,
              )
            : submitProblem(problemId);
        await replay("q01-add");
        expect(
          (await db.select().from(submissions)).filter((r) => r.taskId === TASK_ID),
        ).toMatchObject([{ reviewSource: "manual", verdict: "pass" }]);
        expect(await db.select().from(skillEvidence)).toEqual([]);
        await replay("q02-sub");
        const passes = (await db.select().from(submissions)).filter((r) => r.taskId === TASK_ID);
        expect(passes).toMatchObject([
          { reviewSource: "tests", verdict: "pass", reviewedAt: solvedAt },
        ]);
        expect(passes).toHaveLength(1);
        expect(await db.select().from(skillEvidence)).toMatchObject([
          { submissionId: passes[0].id, skillId: "calc" },
        ]);
        expect(
          (await db.select().from(taskProgress)).find((r) => r.taskId === TASK_ID),
        ).toMatchObject({ status: "passed", passedAt: solvedAt });
        expect(observations.length).toBeGreaterThan(0);
        expect(observations.every((r) => r.status === "passed" && r.passes === 1)).toBe(true);
        expect(await db.select().from(certificates)).toEqual(beforeCertificates);
        expect((await db.select().from(enrollments))[0].status).toBe(
          withCertificate ? "completed" : "active",
        );
        vi.setSystemTime(new Date("2026-11-11T03:00:00Z"));
        await replay("q01-add");
        expect(
          (await db.select().from(taskProgress)).find((r) => r.taskId === TASK_ID)?.passedAt,
        ).toEqual(solvedAt);
        const view = await readManualCompletion(db, "learner", "stage");
        expect(view.units.flatMap((u) => u.tasks).find((t) => t.id === TASK_ID)).toMatchObject({
          reviewSource: "tests",
          manualReason: null,
        });
        expect(
          (await db.select().from(submissions)).filter((row) => row.reviewSource === "manual"),
        ).toHaveLength(withCertificate ? 1 : 0);
        expect(
          (await db.select().from(taskProblemResults)).every((row) => row.source === "tests"),
        ).toBe(true);
        expect((await manual(undefined, true)).status).toBe(409);
      } finally {
        vi.useRealTimers();
      }
    },
  );

  it.each([
    { remaining: "none", replaced: true },
    { remaining: "manual", replaced: false },
  ] as const)(
    "手動で済みの課題は、書き方の確認が済んで本人の結果だけになったときに置き換える (手動の残り=$remaining)",
    async ({ remaining, replaced }) => {
      const [first, second] = PROBLEMS;
      const problems = [{ ...first, style: [{ kind: "use" as const, target: "const" }] }, second];
      await useOriginalProblems(problems);
      expect((await manual()).status).toBe(200);
      const input = await problemInput(CURRENT, problems, first.id, "export let value = 1;");
      input.localResult.steps.push({
        id: "style",
        label: "書き方",
        status: "passed",
        durationMs: 0,
        summary: "ok",
      });
      input.localResult.style = [{ condition: 0, matched: false, locations: [] }];
      const response = await post(input);
      expect(response.status, await response.clone().text()).toBe(201);
      const { styleAttemptId } = await json<{ styleAttemptId: string }>(response);
      if (remaining === "none") {
        expect((await post(await problemInput(CURRENT, problems, second.id))).status).toBe(201);
      }
      const passes = async () =>
        (await db.select().from(submissions)).filter(
          (r) => r.taskId === TASK_ID && r.verdict === "pass",
        );
      expect(await passes()).toMatchObject([{ reviewSource: "manual" }]);
      const provider = vi.spyOn(reviewCompletion, "callAiReview");
      provider.mockImplementation(async (_env, _prompt, _schema, parse) => {
        const output = parse(
          JSON.stringify({ decision: "accept", reason: "妥当な別解です", examples: [] }),
        );
        if (!output) throw new Error("判定の形式が違います");
        return { ok: true, output, model: "fixture", provider: "anthropic", usage: {} };
      });
      try {
        expect(await processProblemStyleReviews(db, env, styleAttemptId)).toEqual(["applied"]);
      } finally {
        provider.mockRestore();
      }
      const after = await passes();
      if (replaced) {
        expect(after).toMatchObject([{ reviewSource: "tests" }]);
        expect(after).toHaveLength(1);
        expect(await db.select().from(skillEvidence)).toMatchObject([
          { submissionId: after[0].id, skillId: "calc" },
        ]);
      } else {
        expect(after).toMatchObject([{ reviewSource: "manual" }]);
        expect(await db.select().from(skillEvidence)).toEqual([]);
      }
      expect(
        (await db.select().from(taskProgress)).find((r) => r.taskId === TASK_ID),
      ).toMatchObject({ status: "passed" });
    },
  );

  async function setupProblemSteps(problems = PROBLEMS) {
    const built = await problemBundle(CURRENT, problems, true);
    const definition = JSON.stringify(built.definition);
    const bundle = JSON.stringify(built.bundle);
    await db.batch([
      db.update(tasks).set({ definition, bundle }).where(eq(tasks.id, TASK_ID)),
      db.update(taskRevisions).set({ definition, bundle }).where(eq(taskRevisions.taskId, TASK_ID)),
      db.insert(lessons).values([
        { id: "video", sectionId: "unit", title: "計算の基礎", type: "slides", order: 0 },
        {
          id: "step-sub",
          sectionId: "unit",
          title: "問2 引く",
          type: "text",
          order: 1,
          problemTaskId: TASK_ID,
          problemId: "q02-sub",
        },
        {
          id: "step-add",
          sectionId: "unit",
          title: "問1 足す",
          type: "text",
          order: 2,
          problemTaskId: TASK_ID,
          problemId: "q01-add",
        },
      ]),
      db.insert(lessonProgress).values({ userId: "learner", lessonId: "video", completed: false }),
    ]);
    return built;
  }

  it("旧ドリルから分けた問題はコードを重複して表示せず、初めての提出をその日の合格にする", async () => {
    const built = await setupProblemSteps();
    await db.batch([
      db
        .update(lessonProgress)
        .set({ completed: true })
        .where(eq(lessonProgress.lessonId, "video")),
      db.insert(taskProblemResults).values({
        userId: "learner",
        taskId: TASK_ID,
        problemId: "q02-sub",
        contentHash: "b".repeat(64),
        creditHash: CURRENT,
        creditFromId: "q02-old-drill",
        path: "",
        code: "",
        sha256: "",
        attempts: 0,
        firstPassedAt: new Date(1000),
        updatedAt: new Date(2000),
      }),
    ]);
    const query = `/api/tasks/problem-results?taskId=${TASK_ID}&problemId=q02-sub`;
    expect(await (await request(app(), env, query, { token })).json()).toMatchObject({
      files: null,
      previousFiles: [],
      creditFromId: "q02-old-drill",
      passedProblems: 1,
    });
    const fresh = await post(await problemInput(CURRENT, PROBLEMS, "q02-sub", undefined, built));
    expect(fresh.status, await fresh.clone().text()).toBe(201);
    const [saved] = await db
      .select()
      .from(taskProblemResults)
      .where(eq(taskProblemResults.problemId, "q02-sub"));
    expect(saved).toMatchObject({
      creditHash: null,
      creditFromId: null,
      contentHash: CURRENT,
      attempts: 1,
    });
    expect(saved.firstPassedAt.getTime()).toBeGreaterThan(2000);
    expect(saved.firstPassedAt).toEqual(saved.updatedAt);
  });

  it("教材の改訂で引き継いだ合格は次を開き、旧コードは履歴にだけ表示して、新しい提出で置き換える", async () => {
    const built = await setupProblemSteps();
    const oldCode = "export const value = 21;\n";
    await db.batch([
      db
        .update(lessonProgress)
        .set({ completed: true })
        .where(eq(lessonProgress.lessonId, "video")),
      db.insert(taskProblemResults).values({
        userId: "learner",
        taskId: TASK_ID,
        problemId: "q02-sub",
        contentHash: "b".repeat(64),
        creditHash: CURRENT,
        creditFromId: "q02-earlier",
        path: "src/q02-earlier.ts",
        code: oldCode,
        sha256: "old",
        firstPassedAt: new Date(1000),
        updatedAt: new Date(2000),
      }),
    ]);
    const query = `/api/tasks/problem-results?taskId=${TASK_ID}&problemId=q02-sub`;
    expect(await (await request(app(), env, query, { token })).json()).toMatchObject({
      files: null,
      previousFiles: [{ path: "src/q02-earlier.ts", text: oldCode }],
      problems: [
        { id: "q02-sub", status: "passed", state: "submitted" },
        { id: "q01-add", status: "not-submitted", state: "open" },
      ],
      passedProblems: 1,
      taskPassed: false,
    });
    const completion = await post(
      await problemInput(CURRENT, PROBLEMS, "q01-add", undefined, built),
    );
    expect(completion.status, await completion.clone().text()).toBe(201);
    expect(await completion.json()).toMatchObject({ passedProblems: 2, taskPassed: true });
    const newCode = "export const value = 42;\n";
    const fresh = await post(await problemInput(CURRENT, PROBLEMS, "q02-sub", newCode, built));
    expect(fresh.status, await fresh.clone().text()).toBe(201);
    const result = await (await request(app(), env, query, { token })).json();
    expect(result).toMatchObject({ files: [{ path: "src/q02-sub.ts", text: newCode }] });
    expect(result).not.toHaveProperty("previousFiles");
    const [saved] = await db
      .select()
      .from(taskProblemResults)
      .where(eq(taskProblemResults.problemId, "q02-sub"));
    expect(saved).toMatchObject({
      creditHash: null,
      creditFromId: null,
      contentHash: CURRENT,
      attempts: 2,
      firstPassedAt: new Date(1000),
    });
  });

  describe("飛び級テスト", () => {
    const stagePath = "/api/placement/jump";
    const correct = Array.from({ length: 5 }, (_, order) => ({
      question_id: `question-${order}`,
      selected_option_ids: [`right-${order}`],
    }));

    beforeEach(async () => {
      await db.batch([
        db.insert(stages).values({
          id: "jump",
          slug: "jump",
          title: "飛び級先",
          format: 2,
          status: "published",
          prerequisites: JSON.stringify([STAGE_SLUG]),
        }),
        db.insert(placementTests).values({
          stageId: "jump",
          passRate: 0.8,
          contentHash: "test-hash",
          problems: PROBLEMS.map(({ id }) => ({ task_id: TASK_ID, problem_id: id })),
        }),
        db.insert(placementQuestions).values(
          correct.map(({ question_id: id }, order) => ({
            id,
            stageId: "jump",
            order,
            prompt: `問題 ${order}`,
            body: "本文",
            points: 1,
            kind: "single" as const,
          })),
        ),
        db.insert(placementOptions).values(
          correct.flatMap(({ question_id }, order) => [
            {
              id: `right-${order}`,
              questionId: question_id,
              label: "選択肢 A",
              isCorrect: true,
              order: 0,
            },
            {
              id: `wrong-${order}`,
              questionId: question_id,
              label: "選択肢 B",
              isCorrect: false,
              order: 1,
            },
          ]),
        ),
      ]);
    });

    function get(path = stagePath, as = otherToken) {
      return request(app(), env, path, { token: as });
    }

    function quiz(answers = correct, as = otherToken) {
      return request(app(), env, `${stagePath}/quiz`, {
        method: "POST",
        token: as,
        body: JSON.stringify({ answers }),
      });
    }

    it("飛び級テストのないステージ・始められるステージ・見えないステージを断る", async () => {
      expect((await get("/api/placement/stage")).status).toBe(400);
      // 入口は前提なしで開いている。飛び級テストを登録してあっても受け付けない。
      await db.update(stages).set({ prerequisites: null }).where(eq(stages.id, "jump"));
      expect((await get()).status).toBe(400);
      await db
        .update(stages)
        .set({
          category: "開発ラボG",
          prerequisites: JSON.stringify([STAGE_SLUG]),
        })
        .where(eq(stages.id, "jump"));
      expect((await get()).status).toBe(400);
      await db.update(stages).set({ status: "draft", category: null }).where(eq(stages.id, "jump"));
      expect((await get()).status).toBe(400);
      expect((await quiz()).status).toBe(400);
    });

    it("正解を返さず、失敗から24時間は再受験できない", async () => {
      const response = await get();
      expect(response.status, await response.clone().text()).toBe(200);
      const access = await json<{ questions: { options: unknown[] }[] }>(response);
      expect(access.questions).toHaveLength(5);
      expect(access.questions[0]).toEqual({
        id: "question-0",
        kind: "single",
        prompt: "問題 0",
        body: "本文",
        points: 1,
        order: 0,
        options: [
          { id: "right-0", label: "選択肢 A", order: 0 },
          { id: "wrong-0", label: "選択肢 B", order: 1 },
        ],
      });
      expect((await quiz(correct.slice(1))).status).toBe(400);
      const wrong = correct.map((row, order) => ({
        ...row,
        selected_option_ids: [`wrong-${order}`],
      }));
      const failed = await quiz(wrong);
      expect(failed.status, await failed.clone().text()).toBe(200);
      const outcome = await json<{ retry_at: string }>(failed);
      expect(outcome).toEqual({
        passed: false,
        status: "failed",
        quiz_score: 0,
        quiz_max: 5,
        retry_at: expect.any(String),
      });
      expect(await (await get()).json()).toEqual({
        available: false,
        retry_at: outcome.retry_at,
        pass_rate: 0.8,
      });
      expect((await quiz()).status).toBe(409);
      expect(
        (await json<{ skill_map: unknown }>(await get("/api/skill-map/mine"))).skill_map,
      ).toMatchObject({
        stages: expect.arrayContaining([
          expect.objectContaining({
            id: "jump",
            state: "locked",
            placement: { available: false, retry_at: outcome.retry_at },
          }),
        ]),
      });
      await db.update(placementAttempts).set({ finishedAt: new Date(Date.now() - 86_400_000) });
      const results = await Promise.all([quiz(), quiz()]);
      expect(results.map(({ status }) => status).sort()).toEqual([200, 409]);
      expect(await db.select().from(placementAttempts)).toHaveLength(2);
    });

    it("対象問題だけを受講登録なしで提出でき、全問の合格で対象ステージを解放する", async () => {
      const problems = [...PROBLEMS, { id: "q03-other", title: "対象外" }];
      const built = await setupProblemSteps(problems);
      await db.insert(lessons).values({
        id: "step-other",
        sectionId: "unit",
        title: "問3 対象外",
        type: "text",
        order: 3,
        problemTaskId: TASK_ID,
        problemId: "q03-other",
      });
      for (const [path, outcome] of [
        ["local-result", "passed"],
        ["local-runs", "failed"],
      ]) {
        const res = await request(app(), env, `/api/tasks/${path}`, {
          method: "POST",
          token: otherToken,
          body: JSON.stringify({ taskId: TASK_ID, contentHash: CURRENT, outcome }),
        });
        expect(res.status).toBe(404);
      }
      const bundlePath = (taskId: string) => `/api/tasks/bundle?taskId=${taskId}&extension=0.21.0`;
      const problemPath = `/api/tasks/problem-results?taskId=${TASK_ID}`;
      expect((await get(bundlePath(TASK_ID))).status).toBe(404);
      const passed = await quiz();
      expect(passed.status, await passed.clone().text()).toBe(200);
      expect(await passed.json()).toEqual({
        status: "code",
        passed: true,
        quiz_score: 5,
        quiz_max: 5,
        problems: PROBLEMS.map(({ id, title }) => ({
          task_id: TASK_ID,
          problem_id: id,
          title,
          passed: false,
        })),
      });
      expect((await quiz()).status).toBe(409);
      for (const [path, outcome] of [
        ["local-result", "passed"],
        ["local-runs", "failed"],
      ]) {
        const res = await request(app(), env, `/api/tasks/${path}`, {
          method: "POST",
          token: otherToken,
          body: JSON.stringify({ taskId: TASK_ID, contentHash: CURRENT, outcome }),
        });
        expect(res.status).toBe(200);
      }
      expect(await db.select().from(taskLocalRuns)).toEqual([]);
      expect((await get(bundlePath(TASK_ID))).status).toBe(200);
      expect((await get(bundlePath(plain.input.taskId))).status).toBe(404);
      expect((await get(bundlePath(TASK_ID), instructorToken)).status).toBe(404);
      expect(
        (
          await get(
            `/api/tasks/revision-files?taskId=${TASK_ID}&contentHash=${CURRENT}&extension=0.21.0`,
          )
        ).status,
      ).toBe(200);
      expect((await get(`/api/tasks/review-status?taskId=${TASK_ID}`)).status).toBe(200);
      const input = (problemId: string) =>
        problemInput(CURRENT, problems, problemId, undefined, built);
      const outside = await post(await input("q03-other"), otherToken);
      expect(outside.status).toBe(400);
      expect(await json<{ error: string }>(outside)).toEqual({
        error:
          "この問題は飛び級テストの対象ではありません。飛び級テストの画面に出ている問題を提出してください。",
      });
      expect(await get(bundlePath(TASK_ID)).then((r) => r.status)).toBe(200);
      expect((await get(`/api/tasks/bundle?taskId=${TASK_ID}&extension=0.20.0`)).status).toBe(426);
      expect(
        (
          await get(
            `/api/tasks/revision-files?taskId=${TASK_ID}&contentHash=${CURRENT}&extension=0.20.0`,
          )
        ).status,
      ).toBe(426);
      expect(await (await get(problemPath)).json()).toMatchObject({
        placement: { problemIds: ["q01-add", "q02-sub"] },
      });
      const first = await input("q02-sub");
      expect(
        (await post({ ...first, mode: "consult", explanation: "相談します" }, otherToken)).status,
      ).toBe(404);
      expect((await post(first)).status).toBe(409);
      const accepted = await post(first, otherToken);
      expect(accepted.status, await accepted.clone().text()).toBe(201);
      expect(await accepted.json()).toMatchObject({
        passedProblems: 1,
        totalProblems: 2,
        taskPassed: false,
      });
      expect(await (await get(problemPath)).json()).toMatchObject({
        problems: [
          { id: "q01-add", status: "not-submitted" },
          { id: "q02-sub", status: "passed" },
        ],
      });
      expect(await (await get()).json()).toMatchObject({
        status: "code",
        problems: [{ passed: false }, { passed: true }],
      });
      expect(await db.select().from(stageUnlocks)).toEqual([]);
      const final = await post(await input("q01-add"), otherToken);
      expect(final.status, await final.clone().text()).toBe(201);
      expect(await final.json()).toMatchObject({
        passedProblems: 2,
        totalProblems: 2,
        taskPassed: true,
      });
      expect(await db.select().from(placementAttempts)).toMatchObject([
        { status: "passed", passedProblems: [`${TASK_ID}#q02-sub`, `${TASK_ID}#q01-add`] },
      ]);
      expect(await db.select().from(stageUnlocks)).toMatchObject([
        { stageId: "jump", via: "placement", userId: "other" },
      ]);
      expect(await db.select().from(notifications)).toMatchObject([
        { type: "placement_passed", userId: "other" },
      ]);
      expect(await db.select().from(auditLogs)).toMatchObject([
        { action: "placement_pass", targetId: "jump" },
      ]);
      expect(await db.select().from(taskProblemResults)).toEqual([]);
      expect(await db.select().from(submissions)).toEqual([]);
      expect(await db.select().from(enrollments)).toMatchObject([
        { userId: "learner", stageId: "stage" },
      ]);
      expect((await get(bundlePath(TASK_ID))).status).toBe(404);
      expect(
        (await json<{ skill_map: unknown }>(await get("/api/skill-map/mine"))).skill_map,
      ).toMatchObject({
        stages: expect.arrayContaining([
          expect.objectContaining({ id: "stage", state: "unlocked" }),
          expect.objectContaining({ id: "jump", state: "unlocked" }),
        ]),
      });
      expect(
        (
          await request(app(), env, "/api/stages/jump/start", {
            method: "POST",
            token: otherToken,
          })
        ).status,
      ).toBe(200);
    });

    it("受験の記録があっても、対象のステージが見えなくなったりロックでなくなったら配布と提出を断る", async () => {
      const problems = [...PROBLEMS];
      const built = await setupProblemSteps(problems);
      expect((await quiz()).status).toBe(200);
      const bundle = `/api/tasks/bundle?taskId=${TASK_ID}&extension=0.21.0`;
      const problemPath = `/api/tasks/problem-results?taskId=${TASK_ID}`;
      const input = () => problemInput(CURRENT, problems, "q01-add", undefined, built);
      const blocked = async () => {
        expect((await get(bundle)).status).toBe(404);
        expect((await get(problemPath)).status).toBe(404);
        expect((await post(await input(), otherToken)).status).toBe(404);
        expect(await db.select().from(placementAttempts)).toMatchObject([
          { status: "code", passedProblems: [] },
        ]);
      };
      expect((await get(bundle)).status).toBe(200);
      // 前提を終えて、対象のステージがロックでなくなった。
      await db.update(stages).set({ prerequisites: null }).where(eq(stages.id, "jump"));
      await blocked();
      // 退役・非公開になった。
      await db
        .update(stages)
        .set({ prerequisites: JSON.stringify([STAGE_SLUG]), status: "draft" })
        .where(eq(stages.id, "jump"));
      await blocked();
      // 対象外の島になった。
      await db
        .update(stages)
        .set({ status: "published", category: "開発ラボG" })
        .where(eq(stages.id, "jump"));
      await blocked();
      // 戻せば、また配布も提出もできる。
      await db.update(stages).set({ category: null }).where(eq(stages.id, "jump"));
      expect((await get(bundle)).status).toBe(200);
      expect((await post(await input(), otherToken)).status).toBe(201);
    });

    it("課題のステージが受講者のスキルマップから外れたら、配布を断る", async () => {
      await setupProblemSteps([...PROBLEMS]);
      expect((await quiz()).status).toBe(200);
      const bundle = `/api/tasks/bundle?taskId=${TASK_ID}&extension=0.21.0`;
      expect((await get(bundle)).status).toBe(200);
      await db.update(stages).set({ status: "draft" }).where(eq(stages.id, "stage"));
      expect((await get(bundle)).status).toBe(404);
    });

    it("受講登録のある人は通常の課題に提出し、受験にも数える", async () => {
      expect((await quiz(correct, token)).status).toBe(200);
      const attempts = await loadPlacementTaskAttempts(db, "learner", {
        id: TASK_ID,
        stageId: "stage",
        variantOf: null,
      });
      expect(attempts).toHaveLength(1);
      expect(attempts[0]).toMatchObject({
        passedProblems: [],
        problems: PROBLEMS.map(({ id }) => ({ task_id: TASK_ID, problem_id: id })),
      });
      const first = await submitProblem("q01-add");
      expect(first).toEqual({
        problemId: "q01-add",
        passedProblems: 1,
        totalProblems: 2,
        taskPassed: false,
      });
      expect(await db.select().from(taskProblemResults)).toMatchObject([
        { userId: "learner", problemId: "q01-add", contentHash: CURRENT },
      ]);
      expect(await db.select().from(submissions)).toEqual([]);
      expect(await db.select().from(placementAttempts)).toMatchObject([
        { status: "code", passedProblems: [`${TASK_ID}#q01-add`] },
      ]);
      expect(await db.select().from(stageUnlocks)).toEqual([]);
      const second = await submitProblem("q02-sub");
      expect(second).toEqual({
        problemId: "q02-sub",
        passedProblems: 2,
        totalProblems: 2,
        taskPassed: true,
      });
      expect(await db.select().from(placementAttempts)).toMatchObject([
        { status: "passed", passedProblems: [`${TASK_ID}#q01-add`, `${TASK_ID}#q02-sub`] },
      ]);
      expect(await db.select().from(stageUnlocks)).toMatchObject([
        { userId: "learner", stageId: "jump", via: "placement" },
      ]);
      expect(await db.select().from(taskProblemResults)).toMatchObject([
        { userId: "learner", problemId: "q01-add" },
        { userId: "learner", problemId: "q02-sub" },
      ]);
      expect(await db.select().from(submissions)).toMatchObject([
        { studentId: "learner", taskId: TASK_ID, verdict: "pass", reviewSource: "tests" },
      ]);
    });

    it("受験記録の読み込みが失敗しても、通常の提出は成功する", async () => {
      expect((await quiz(correct, token)).status).toBe(200);
      const load = vi
        .spyOn(placementAccess, "loadLivePlacementTaskAttempts")
        .mockRejectedValue(new Error("D1 が一時的に使えません"));
      const warned = vi.spyOn(console, "warn").mockImplementation(() => {});
      try {
        expect(await submitProblem("q01-add")).toMatchObject({
          problemId: "q01-add",
          passedProblems: 1,
        });
        expect(warned).toHaveBeenCalledTimes(1);
      } finally {
        load.mockRestore();
        warned.mockRestore();
      }
      expect(await db.select().from(taskProblemResults)).toMatchObject([
        { userId: "learner", problemId: "q01-add" },
      ]);
      expect(await db.select().from(placementAttempts)).toMatchObject([
        { status: "code", passedProblems: [] },
      ]);
    });

    it("受験に含まれない問題と古い版は受験に残さず、通常の提出は成功する", async () => {
      const extra = { id: "q03-other", title: "対象外" };
      const problems = [...PROBLEMS, extra];
      await useOriginalProblems(problems);
      expect((await quiz(correct, token)).status).toBe(200);
      const outside = await post(await problemInput(CURRENT, problems, extra.id));
      expect(outside.status, await outside.clone().text()).toBe(201);
      expect(await outside.json()).toEqual({
        problemId: extra.id,
        passedProblems: 1,
        totalProblems: 3,
        taskPassed: false,
      });
      expect(await db.select().from(placementAttempts)).toMatchObject([
        { status: "code", passedProblems: [] },
      ]);

      const oldHash = "d".repeat(64);
      const same = await problemBundle(oldHash, problems);
      const starterPath = "src/q01-add.ts";
      const starter = Buffer.from(same.bundle.files[starterPath], "base64").toString("utf8");
      same.bundle.files[starterPath] = Buffer.from(`// note\n\n${starter}`).toString("base64");
      await db.insert(taskRevisions).values({
        taskId: TASK_ID,
        contentHash: oldHash,
        definition: JSON.stringify(same.definition),
        bundle: JSON.stringify(same.bundle),
      });
      const old = await post(await problemInput(oldHash, problems, "q01-add", undefined, same));
      expect(old.status, await old.clone().text()).toBe(201);
      expect(await old.json()).toMatchObject({ problemId: "q01-add", taskPassed: false });
      expect(await db.select().from(taskProblemResults)).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ problemId: extra.id, contentHash: CURRENT }),
          expect.objectContaining({ problemId: "q01-add", contentHash: oldHash }),
        ]),
      );
      expect(await db.select().from(placementAttempts)).toMatchObject([
        { status: "code", passedProblems: [] },
      ]);
      expect(await db.select().from(stageUnlocks)).toEqual([]);
    });

    const style = [
      { kind: "avoid" as const, target: "let", description: "let を使わない" },
      { kind: "use" as const, target: "const", description: "const を使う" },
    ];
    const styledProblems = [{ ...PROBLEMS[0], style }, PROBLEMS[1]];

    async function styledSubmission(matched: boolean[]) {
      const input = await problemInput(CURRENT, styledProblems, "q01-add", "export let value = 1;");
      input.localResult.steps.push({
        id: "style",
        label: "書き方",
        status: "passed",
        durationMs: 0,
        summary: "ok",
      });
      input.localResult.style = matched.map((ok, condition) => ({
        condition,
        matched: ok,
        locations: [],
      }));
      return input;
    }

    it("書き方を満たさない受験者の提出は記録せず、満たす提出は記録する", async () => {
      await useOriginalProblems(styledProblems);
      expect((await quiz()).status).toBe(200);
      const rejected = await post(await styledSubmission([false, true]), otherToken);
      expect(rejected.status, await rejected.clone().text()).toBe(400);
      expect(await rejected.json()).toEqual({
        error:
          "飛び級テストでは、書き方の条件もすべて満たしてください。\n条件に合っていません: let を使わない",
      });
      expect(await db.select().from(placementAttempts)).toMatchObject([
        { status: "code", passedProblems: [] },
      ]);
      expect(await db.select().from(aiReviewJobs)).toEqual([]);
      expect(await db.select().from(taskProblemResults)).toEqual([]);
      expect(await db.select().from(submissions)).toEqual([]);

      const accepted = await post(await styledSubmission([true, true]), otherToken);
      expect(accepted.status, await accepted.clone().text()).toBe(201);
      expect(await accepted.json()).toMatchObject({
        problemId: "q01-add",
        passedProblems: 1,
        totalProblems: 2,
        taskPassed: false,
      });
      expect(await db.select().from(placementAttempts)).toMatchObject([
        { status: "code", passedProblems: [`${TASK_ID}#q01-add`] },
      ]);
      expect(await db.select().from(aiReviewJobs)).toEqual([]);
      expect(await db.select().from(taskProblemResults)).toEqual([]);
      expect(await db.select().from(submissions)).toEqual([]);
    });

    it("受講登録済みで書き方を満たさない提出は確認待ちになり、受験には残さない", async () => {
      await useOriginalProblems(styledProblems);
      expect((await quiz(correct, token)).status).toBe(200);
      const pending = await post(await styledSubmission([false, true]));
      expect(pending.status, await pending.clone().text()).toBe(201);
      expect(await pending.json()).toMatchObject({
        problemId: "q01-add",
        styleStatus: "pending",
        passedProblems: 0,
        taskPassed: false,
      });
      expect(await db.select().from(aiReviewJobs)).toHaveLength(1);
      expect(await db.select().from(taskProblemResults)).toMatchObject([
        { userId: "learner", problemId: "q01-add", styleStatus: "pending" },
      ]);
      expect(await db.select().from(placementAttempts)).toMatchObject([
        { status: "code", passedProblems: [] },
      ]);

      const accepted = await post(await styledSubmission([true, true]));
      expect(accepted.status, await accepted.clone().text()).toBe(201);
      const body = await accepted.json();
      expect(body).toMatchObject({ problemId: "q01-add", passedProblems: 1, taskPassed: false });
      expect(body).not.toHaveProperty("styleStatus");
      expect(await db.select().from(placementAttempts)).toMatchObject([
        { status: "code", passedProblems: [`${TASK_ID}#q01-add`] },
      ]);
      expect(await db.select().from(taskProblemResults)).toMatchObject([
        { userId: "learner", problemId: "q01-add", styleStatus: null },
      ]);
    });

    it("受験中の指定の問題だけレッスンの順番のロックを外す", async () => {
      await db
        .update(placementTests)
        .set({ problems: [{ task_id: TASK_ID, problem_id: "q01-add" }] })
        .where(eq(placementTests.stageId, "jump"));
      await setupProblemSteps();
      const locked = await json<{ problems: Record<string, unknown>[] }>(await problemResults());
      expect(locked.problems).toMatchObject([
        { id: "q02-sub", state: "locked-video", afterLessonId: "video", afterTitle: "計算の基礎" },
        { id: "q01-add", state: "locked-video", afterLessonId: "video" },
      ]);

      expect((await quiz(correct, token)).status).toBe(200);
      const opened = await json<{ problems: Record<string, unknown>[] }>(await problemResults());
      expect(opened.problems[0]).toMatchObject({
        id: "q02-sub",
        state: "locked-video",
        afterLessonId: "video",
        afterTitle: "計算の基礎",
      });
      expect(opened.problems[1]).toMatchObject({
        id: "q01-add",
        state: "open",
        stepLessonId: "step-add",
      });
      expect(opened.problems[1]).not.toHaveProperty("afterLessonId");
      expect(opened.problems[1]).not.toHaveProperty("afterTitle");

      const stageList = async () => {
        const response = await request(app(), env, "/api/tasks/for-stage/stage", { token });
        const body = await json<{ tasks: { id: string; problems?: Record<string, unknown>[] }[] }>(
          response,
        );
        return body.tasks.find((task) => task.id === TASK_ID)?.problems;
      };
      expect(await stageList()).toMatchObject([
        { id: "q02-sub", state: "locked-video", afterLessonId: "video" },
        { id: "q01-add", state: "locked-video", afterLessonId: "video" },
      ]);

      await db
        .update(lessonProgress)
        .set({ completed: true })
        .where(eq(lessonProgress.lessonId, "video"));
      const previous = await json<{ problems: Record<string, unknown>[] }>(await problemResults());
      expect(previous.problems[0]).toMatchObject({ id: "q02-sub", state: "open" });
      expect(previous.problems[0]).not.toHaveProperty("afterLessonId");
      expect(previous.problems[1]).toMatchObject({ id: "q01-add", state: "open" });
      expect(previous.problems[1]).not.toHaveProperty("afterLessonId");
      expect(previous.problems[1]).not.toHaveProperty("afterTitle");
      expect(await stageList()).toMatchObject([
        { id: "q02-sub", state: "open" },
        {
          id: "q01-add",
          state: "locked-previous",
          afterLessonId: "step-sub",
          afterTitle: "問2 引く",
        },
      ]);
    });

    it("受講登録済みで前の動画を終えていなくても、受験中の問題は提出できる", async () => {
      await db
        .update(placementTests)
        .set({ problems: [{ task_id: TASK_ID, problem_id: "q01-add" }] })
        .where(eq(placementTests.stageId, "jump"));
      const built = await setupProblemSteps();
      expect((await quiz(correct, token)).status).toBe(200);

      const oldHash = "d".repeat(64);
      await db.insert(taskRevisions).values({
        taskId: TASK_ID,
        contentHash: oldHash,
        definition: JSON.stringify(built.definition),
        bundle: JSON.stringify({ ...built.bundle, contentHash: oldHash }),
      });
      const stale = await post(await problemInput(oldHash, PROBLEMS, "q01-add", undefined, built));
      expect(stale.status, await stale.clone().text()).toBe(409);
      expect(await stale.json()).toMatchObject({
        error: "この問題はまだ解けません。先に「計算の基礎」を終えてください。",
      });

      const blocked = await post(
        await problemInput(CURRENT, PROBLEMS, "q02-sub", undefined, built),
      );
      expect(blocked.status, await blocked.clone().text()).toBe(409);
      expect(await blocked.json()).toMatchObject({
        error: "この問題はまだ解けません。先に「計算の基礎」を終えてください。",
      });
      expect(await db.select().from(taskProblemResults)).toEqual([]);
      expect(await db.select().from(placementAttempts)).toMatchObject([
        { status: "code", passedProblems: [] },
      ]);

      const accepted = await post(
        await problemInput(CURRENT, PROBLEMS, "q01-add", undefined, built),
      );
      expect(accepted.status, await accepted.clone().text()).toBe(201);
      expect(await db.select().from(taskProblemResults)).toMatchObject([
        { userId: "learner", problemId: "q01-add", contentHash: CURRENT },
      ]);
      expect(await db.select().from(placementAttempts)).toMatchObject([
        { status: "passed", passedProblems: [`${TASK_ID}#q01-add`] },
      ]);
      expect(await db.select().from(lessonProgress)).toMatchObject([
        { userId: "learner", lessonId: "video", completed: false },
      ]);
    });
  });

  it("AI が確認中の問題を完了に数えず、次の問題を提出できる", async () => {
    const [next, first] = PROBLEMS;
    const problems = [next, { ...first, style: [{ kind: "avoid" as const, target: "let" }] }];
    const built = await setupProblemSteps(problems);
    await db
      .update(lessonProgress)
      .set({ completed: true })
      .where(eq(lessonProgress.lessonId, "video"));
    const input = await problemInput(CURRENT, problems, first.id, "export let value = 1;", built);
    input.localResult.steps.push({
      id: "style",
      label: "書き方",
      status: "passed",
      durationMs: 0,
      summary: "ok",
    });
    input.localResult.style = [{ condition: 0, matched: false, locations: [] }];
    const submitted = await post(input);
    expect(submitted.status, await submitted.clone().text()).toBe(201);
    expect(await (await problemResults()).json()).toMatchObject({
      passedProblems: 0,
      problems: [
        { id: first.id, state: "open", styleStatus: "pending", status: "not-submitted" },
        { id: next.id, state: "open", status: "not-submitted" },
      ],
    });
    const following = await post(await problemInput(CURRENT, problems, next.id, undefined, built));
    expect(following.status, await following.clone().text()).toBe(201);
    expect(await following.json()).toMatchObject({ passedProblems: 1, taskPassed: false });
  });

  async function problemResults() {
    return request(app(), env, `/api/tasks/problem-results?taskId=${TASK_ID}`, { token });
  }

  async function recordLegacyPass(
    reviewSource: "ai" | "human",
    status: "passed" | "ai-passed" | "resubmit",
  ) {
    const oldHash = "d".repeat(64);
    const { problems: _problems, ...legacyManifest } = plain.bundle.manifest;
    const oldBundle = {
      ...plain.bundle,
      contentHash: oldHash,
      manifest: { ...legacyManifest, id: TASK_ID },
    };
    const passedAt = new Date("2026-12-02T03:00:00Z");
    await db.batch([
      db.insert(taskRevisions).values({
        taskId: TASK_ID,
        contentHash: oldHash,
        definition: JSON.stringify(oldBundle.manifest),
        bundle: JSON.stringify(oldBundle),
      }),
      db.insert(submissions).values({
        studentId: "learner",
        taskId: TASK_ID,
        taskContentHash: oldHash,
        taskSnapshot: oldBundle,
        stageTitle: STAGE_TITLE,
        assignmentTitle: "計算",
        code: "旧形式の解答",
        status: "passed",
        verdict: "pass",
        reviewSource,
        reviewedAt: passedAt,
        submittedAt: new Date("2026-11-30T03:00:00Z"),
      }),
      db.insert(taskProgress).values({
        userId: "learner",
        taskId: TASK_ID,
        contentHash: oldHash,
        status,
        passedAt,
        updatedAt: passedAt,
      }),
    ]);
    return passedAt;
  }

  it.each(["ai", "human"] as const)(
    "旧形式の %s 合格を全問に引き継ぎ、本人の問題の提出を優先する",
    async (source) => {
      const built = await setupProblemSteps();
      const passedAt = await recordLegacyPass(source, source === "ai" ? "ai-passed" : "passed");
      const readResults = async () => {
        const response = await problemResults();
        expect(response.status, await response.clone().text()).toBe(200);
        return json<{
          problems: {
            id: string;
            status: string;
            source: string | null;
            firstPassedAt: string | null;
          }[];
          passedProblems: number;
          totalProblems: number;
          taskPassed: boolean;
        }>(response);
      };
      const initial = await readResults();
      expect(initial).toMatchObject({ passedProblems: 2, totalProblems: 2, taskPassed: true });
      for (const problem of initial.problems) {
        expect(problem).toMatchObject({
          state: "submitted",
          status: "passed",
          source: "legacy-pass",
          firstPassedAt: passedAt.toISOString(),
        });
        expect(problem).not.toHaveProperty("code");
        expect(problem).not.toHaveProperty("path");
        expect(problem).not.toHaveProperty("afterLessonId");
      }
      const catalog = await json<{ tasks: TaskSummary[] }>(
        await request(app(), env, "/api/tasks/for-stage/stage", { token }),
      );
      expect(catalog.tasks.find(({ id }) => id === TASK_ID)).toMatchObject({
        problems_total: 2,
        problems_passed: 2,
        problem_items: PROBLEMS.map(() => ({
          state: "submitted",
          resultSource: "legacy-pass",
          firstPassedAt: passedAt.toISOString(),
        })),
      });
      const progress = await json<{ rows: { lesson_id: string; completed: boolean }[] }>(
        await request(app(), env, "/api/lesson-progress", { token }),
      );
      expect(progress.rows).toEqual(
        expect.arrayContaining(
          ["step-add", "step-sub"].map((lesson_id) =>
            expect.objectContaining({ lesson_id, completed: true }),
          ),
        ),
      );
      expect(await db.select().from(taskProblemResults)).toEqual([]);
      expect(await db.select().from(skillEvidence)).toEqual([]);
      expect(await db.select().from(studyActivity)).toEqual([]);
      const caller = {
        id: "learner",
        role: "student",
        tenantId: "ses",
        name: "受講者",
        email: "test@example.com",
      } as const;
      expect(await loadFocusCompletions(db, caller, passedAt.getTime())).toEqual([]);
      expect(
        (await loadSkillProfileCountsByUser(db, [caller.id])).get(caller.id)?.completedLessons,
      ).toBe(0);
      const points = await loadPointsMine(db, env.DB, caller, passedAt.getTime());
      expect(points.points.missions.find(({ id }) => id === "task")?.current).toBe(0);

      const response = await post(await gatedInput(built));
      expect(response.status, await response.clone().text()).toBe(201);
      expect(await response.json()).toMatchObject({ passedProblems: 2, totalProblems: 2 });
      const updated = await readResults();
      expect(updated.problems.map(({ id, source }) => ({ id, source }))).toEqual([
        { id: "q02-sub", source: "legacy-pass" },
        { id: "q01-add", source: "tests" },
      ]);
      expect(await db.select().from(taskProblemResults)).toHaveLength(1);
      expect(await db.select().from(submissions)).toHaveLength(1);
    },
  );

  it.each(["pass", "resubmit"] as const)(
    "管理者が既存の課題全体の提出を %s にすると問題の一覧に反映する",
    async (verdict) => {
      const [legacy] = await db
        .insert(submissions)
        .values({
          studentId: "learner",
          taskId: TASK_ID,
          taskContentHash: "d".repeat(64),
          stageTitle: STAGE_TITLE,
          assignmentTitle: "計算",
          code: "",
          aiReviewStatus: "escalated",
        })
        .returning({ id: submissions.id });
      const response = await request(app(), env, `/api/submissions/${legacy.id}`, {
        token: instructorToken,
        method: "PATCH",
        body: JSON.stringify({ verdict, expectUndecided: true }),
      });
      expect(response.status, await response.clone().text()).toBe(200);
      expect(await (await problemResults()).json()).toMatchObject({
        taskPassed: verdict === "pass",
        passedProblems: verdict === "pass" ? PROBLEMS.length : 0,
        problems: PROBLEMS.map(() => ({ source: verdict === "pass" ? "legacy-pass" : null })),
      });
    },
  );

  it("書き方の記録が無い AI 確認待ちの旧提出は、人のレビューへ回し、それ以外は触らない", async () => {
    const insert = async (aiReviewStatus: "queued" | "escalated") => {
      const [row] = await db
        .insert(submissions)
        .values({
          studentId: "learner",
          taskId: TASK_ID,
          taskContentHash: "d".repeat(64),
          stageTitle: STAGE_TITLE,
          assignmentTitle: "計算",
          code: "",
          aiReviewStatus,
        })
        .returning({ id: submissions.id });
      await db.insert(aiReviewJobs).values({ submissionId: row.id, nextAttemptAt: new Date(0) });
      return row.id;
    };
    const queued = await insert("queued");
    const other = await insert("escalated");
    await db.update(submissions).set({ verdict: "pass" }).where(eq(submissions.id, other));
    expect((await processProblemStyleReviews(db, env)).sort()).toEqual(["skipped", "skipped"]);
    const [moved] = await db.select().from(submissions).where(eq(submissions.id, queued));
    expect(moved.aiReviewStatus).toBe("escalated");
    // needsHumanReview は verdict なし・queued/superseded 以外を人のキューに数える。
    expect(moved.verdict).toBeNull();
    const [kept] = await db.select().from(submissions).where(eq(submissions.id, other));
    expect(kept.aiReviewStatus).toBe("escalated");
    const reviews = await db.select().from(aiReviews);
    expect(reviews).toHaveLength(1);
    expect(reviews[0]).toMatchObject({
      submissionId: queued,
      outcome: "escalated",
      routeReasons: ["ai-unavailable"],
    });
  });

  it("旧形式の合格提出が残っていても、再提出待ちなら引き継がない", async () => {
    await recordLegacyPass("human", "resubmit");
    const response = await problemResults();
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
      taskPassed: false,
      passedProblems: 0,
      problems: PROBLEMS.map(() => ({ status: "not-submitted", source: null })),
    });
  });

  it("課題と解放ステップの手がかりを順に返し、本人の受講登録と進捗を反映する", async () => {
    await setupProblemSteps();
    await db.batch([
      db.insert(enrollments).values({ userId: "teacher", stageId: "stage" }),
      db.insert(stages).values([
        { id: "previous", slug: "dev-env-basics", title: "開発環境", status: "published" },
        { id: "draft", slug: "draft-stage", title: "下書き", status: "draft" },
        { id: "archived", slug: "archived-stage", title: "非公開", status: "archived" },
        { id: "retired", slug: "devlab-ts-prework", title: "退役", status: "published" },
      ]),
      db.insert(sections).values(
        ["previous", "draft", "archived", "retired"].map((stageId) => ({
          id: `${stageId}-unit`,
          stageId,
          title: "単元",
        })),
      ),
      db.insert(lessons).values([
        { id: "summary", sectionId: "unit", title: "計算のまとめ", type: "text" },
        {
          id: "previous-lesson",
          sectionId: "previous-unit",
          title: "環境のまとめ",
          type: "text",
        },
        ...["draft", "archived", "retired"].map((stageId) => ({
          id: `${stageId}-lesson`,
          sectionId: `${stageId}-unit`,
          title: "参照対象外",
          type: "text" as const,
        })),
      ]),
      db.insert(lessonProgress).values([
        { userId: "learner", lessonId: "summary", completed: true },
        { userId: "teacher", lessonId: "video", completed: true },
      ]),
      db.insert(taskRefs).values([
        { taskId: TASK_ID, problemId: "", position: 0, lessonId: "summary" },
        { taskId: TASK_ID, problemId: "", position: 1, lessonId: "draft-lesson" },
        { taskId: TASK_ID, problemId: "", position: 2, lessonId: "archived-lesson" },
        { taskId: TASK_ID, problemId: "", position: 3, lessonId: "retired-lesson" },
        { taskId: TASK_ID, problemId: "q02-sub", position: 1, lessonId: "summary" },
        { taskId: TASK_ID, problemId: "q02-sub", position: 0, lessonId: "previous-lesson" },
      ]),
    ]);

    async function expectRefs(viewerToken: string, crossStageAccess: boolean, staff = false) {
      const summary = {
        lessonId: "summary",
        stageId: "stage",
        title: "計算のまとめ",
        lessonType: "text",
        accessible: true,
        completed: !staff,
      };
      const auto = {
        lessonId: "video",
        stageId: "stage",
        title: "計算の基礎",
        lessonType: "slides",
        accessible: true,
        completed: staff,
        auto: true,
      };
      const previous = {
        lessonId: "previous-lesson",
        stageId: "previous",
        stageTitle: "開発環境",
        title: "環境のまとめ",
        lessonType: "text",
        accessible: crossStageAccess,
        completed: false,
      };
      const expected = {
        refs: [summary],
        problems: [
          { id: "q02-sub", refs: [auto, previous, summary] },
          { id: "q01-add", refs: [auto] },
        ],
      };
      const results = await request(app(), env, `/api/tasks/problem-results?taskId=${TASK_ID}`, {
        token: viewerToken,
      });
      expect(results.status, await results.clone().text()).toBe(200);
      expect(await results.json()).toMatchObject(expected);

      const catalog = await request(app(), env, "/api/tasks/for-stage/stage", {
        token: viewerToken,
      });
      expect(catalog.status, await catalog.clone().text()).toBe(200);
      expect(await catalog.json()).toMatchObject({
        tasks: [
          {
            id: TASK_ID,
            ...expected,
            problem_items: [
              {
                id: "q01-add",
                title: "足す",
                label: "問1",
                source: "src/q01-add.ts",
                stepLessonId: "step-add",
                state: staff ? "locked-previous" : "locked-video",
                ...(staff
                  ? { afterLessonId: "step-sub", afterTitle: "問2 引く" }
                  : { afterLessonId: "video", afterTitle: "計算の基礎" }),
                refs: [auto],
              },
              {
                id: "q02-sub",
                title: "引く",
                label: "問2",
                source: "src/q02-sub.ts",
                stepLessonId: "step-sub",
                ...(staff
                  ? { state: "open" as const }
                  : {
                      state: "locked-video" as const,
                      afterLessonId: "video",
                      afterTitle: "計算の基礎",
                    }),
                refs: [auto, previous, summary],
              },
            ],
          },
          { id: plain.input.taskId, refs: [] },
        ],
      });
    }
    await expectRefs(token, false);
    await expectRefs(instructorToken, true, true);
    await db.insert(enrollments).values({
      userId: "learner",
      stageId: "previous",
      status: "completed",
    });
    await expectRefs(token, true);
  });

  it("動画で解放しない課題も問題の手がかりを返し、手がかりのない箇所は空配列にする", async () => {
    const empty = await problemResults();
    expect(empty.status).toBe(200);
    expect(await empty.json()).toMatchObject({ refs: [], problems: [{ refs: [] }, { refs: [] }] });

    await db.batch([
      db
        .insert(lessons)
        .values({ id: "summary", sectionId: "unit", title: "まとめ", type: "text" }),
      db.insert(taskRefs).values({
        taskId: TASK_ID,
        problemId: "q01-add",
        position: 0,
        lessonId: "summary",
      }),
    ]);
    const results = await problemResults();
    expect(results.status).toBe(200);
    const body = await results.json();
    expect(body).toMatchObject({
      refs: [],
      problems: [
        {
          id: "q01-add",
          refs: [
            {
              lessonId: "summary",
              stageId: "stage",
              title: "まとめ",
              lessonType: "text",
              completed: false,
              accessible: true,
            },
          ],
        },
        { id: "q02-sub", refs: [] },
      ],
    });
    expect(body).not.toHaveProperty("gated");

    await submitProblem("q01-add");
    const stage = await request(app(), env, "/api/tasks/for-stage/stage", { token });
    expect(stage.status).toBe(200);
    const catalog = await json<{ tasks: TaskSummary[] }>(stage);
    const task = catalog.tasks.find(({ id }) => id === TASK_ID);
    expect(task).toMatchObject({ problems_total: 2, problems_passed: 1 });
    expect(task?.problem_items).toEqual([
      {
        id: "q01-add",
        title: "足す",
        label: "問1",
        source: "src/q01-add.ts",
        state: "submitted",
        resultSource: "tests",
        firstPassedAt: expect.any(String),
        refs: [
          {
            lessonId: "summary",
            stageId: "stage",
            title: "まとめ",
            lessonType: "text",
            completed: false,
            accessible: true,
          },
        ],
      },
      {
        id: "q02-sub",
        title: "引く",
        label: "問2",
        source: "src/q02-sub.ts",
        state: "open",
        refs: [],
      },
    ]);
    expect(task).not.toHaveProperty("problems");
    expect(catalog.tasks.find(({ id }) => id === plain.input.taskId)).not.toHaveProperty(
      "problem_items",
    );
  });

  async function stepProgress(lessonId: string) {
    const [row] = await db
      .select()
      .from(lessonProgress)
      .where(eq(lessonProgress.lessonId, lessonId));
    return row;
  }

  async function gatedInput(built: Awaited<ReturnType<typeof setupProblemSteps>>) {
    const input = await problemInput(CURRENT, PROBLEMS, "q01-add");
    input.localResult.manifestSha256 = await hashBytes(
      new TextEncoder().encode(built.manifestText),
    );
    return input;
  }

  it.each(["after", "test", "broken"] as const)(
    "旧版の提出を問題ごとに照合する (%s)",
    async (change) => {
      const problems = [
        ...PROBLEMS,
        { id: "q03-mul", title: "掛ける" },
        { id: "q04-div", title: "割る" },
      ];
      const old = await problemBundle(CURRENT, problems);
      const currentHash = "b".repeat(64);
      const current = await problemBundle(
        currentHash,
        problems,
        true,
        change === "test" ? "q02-sub" : undefined,
      );
      await db.batch([
        db
          .update(tasks)
          .set({ definition: JSON.stringify(old.definition), bundle: JSON.stringify(old.bundle) })
          .where(eq(tasks.id, TASK_ID)),
        db
          .update(taskRevisions)
          .set({ definition: JSON.stringify(old.definition), bundle: JSON.stringify(old.bundle) })
          .where(eq(taskRevisions.taskId, TASK_ID)),
      ]);
      for (const problem of problems.slice(0, 3)) {
        const response = await post(await problemInput(CURRENT, problems, problem.id));
        expect(response.status, await response.clone().text()).toBe(201);
      }
      const version = {
        definition: JSON.stringify(current.definition),
        bundle: JSON.stringify(current.bundle),
      };
      await db.batch([
        db.insert(taskRevisions).values({ taskId: TASK_ID, contentHash: currentHash, ...version }),
        db
          .update(tasks)
          .set({ contentHash: currentHash, ...version })
          .where(eq(tasks.id, TASK_ID)),
        db.insert(lessons).values([
          { id: "video", sectionId: "unit", title: "計算の動画", type: "slides", order: 0 },
          ...problems.map((problem, i) => ({
            id: `step-${i}`,
            sectionId: "unit",
            title: problem.title,
            type: "text" as const,
            order: i + 1,
            problemTaskId: TASK_ID,
            problemId: problem.id,
          })),
        ]),
        db.insert(lessonProgress).values({ userId: "learner", lessonId: "video", completed: true }),
        // 教材更新前に完了フラグがあっても、最新の提出判定で数え直す。
        db
          .insert(lessonProgress)
          .values({ userId: "learner", lessonId: "step-1", completed: true }),
      ]);
      if (change === "broken") {
        await db
          .update(taskRevisions)
          .set({ bundle: "{" })
          .where(eq(taskRevisions.contentHash, CURRENT));
      }
      expect(
        (await db.select().from(taskRevisions).where(eq(taskRevisions.contentHash, CURRENT)))[0]
          .problemHashes,
      ).toBeNull();
      // 問題一覧を開く前でも、修了の集計には旧版から引き継いだステップが入る。
      const completion = await request(app(), env, "/api/certificates/completion/stage", { token });
      expect(completion.status, await completion.clone().text()).toBe(200);
      expect(await completion.json()).toMatchObject({
        completion: { completed_lessons: change === "after" ? 4 : change === "test" ? 3 : 1 },
      });
      const revisions = await db
        .select()
        .from(taskRevisions)
        .where(eq(taskRevisions.taskId, TASK_ID));
      const previousHashes = revisions.find((row) => row.contentHash === CURRENT)?.problemHashes;
      const currentHashes = revisions.find((row) => row.contentHash === currentHash)?.problemHashes;
      if (change === "after")
        expect(JSON.parse(previousHashes ?? "null")).toEqual(JSON.parse(currentHashes ?? "null"));
      else if (change === "test") {
        const previous = JSON.parse(previousHashes ?? "null");
        const updated = JSON.parse(currentHashes ?? "null");
        expect(
          Object.keys(previous.hashes).filter((id) => previous.hashes[id] !== updated.hashes[id]),
        ).toEqual(["q02-sub"]);
      } else expect(previousHashes).toBeNull();
      const progress = await request(app(), env, "/api/lesson-progress", { token });
      expect(progress.status).toBe(200);
      const { rows, server_decided_lesson_ids } = await json<{
        rows: { lesson_id: string; completed: boolean }[];
        server_decided_lesson_ids: string[];
      }>(progress);
      expect(rows.find((row) => row.lesson_id === "step-1")?.completed).toBe(change === "after");
      expect(rows.find((row) => row.lesson_id === "step-2")?.completed).toBe(
        change === "broken" ? undefined : true,
      );
      // 行が無い取り消し済みの問題も、Web が手元の完了を外せるよう ID を返す (#288)。
      expect(server_decided_lesson_ids).toEqual(expect.arrayContaining(["step-1", "step-2"]));
      expect(server_decided_lesson_ids).not.toContain("video");
      const query = vi.spyOn(database.binding, "prepare");
      let states: string[] = [];
      try {
        const result = await problemResults();
        expect(result.status, await result.clone().text()).toBe(200);
        states =
          change === "after"
            ? ["submitted", "submitted", "submitted", "open"]
            : change === "test"
              ? ["submitted", "open", "submitted", "locked-previous"]
              : ["open", "locked-previous", "locked-previous", "locked-previous"];
        const count = states.filter((state) => state === "submitted").length;
        expect(await result.json()).toMatchObject({
          problems: states.map((state) => ({ state })),
          passedProblems: count,
          taskPassed: false,
        });
        const list = await request(app(), env, "/api/tasks/for-stage/stage", { token });
        expect(list.status, await list.clone().text()).toBe(200);
        expect(await list.json()).toMatchObject({
          tasks: [
            { id: TASK_ID, problems: states.map((state) => ({ state })), problems_passed: count },
            {},
          ],
        });
        // 一覧は写しを直さない。完了は上の GET が提出から返す。
        expect((await stepProgress("step-1"))?.completed).toBe(true);
        expect(await stepProgress("step-0")).toBeUndefined();
        expect(await stepProgress("step-2")).toBeUndefined();
        expect(await stepProgress("step-3")).toBeUndefined();
        if (change !== "broken") {
          const reads = query.mock.calls.filter(
            ([sql]) => sql.includes("from json_each(") && sql.includes("join task_revisions r"),
          );
          expect(reads).toHaveLength(2);
          expect(query.mock.calls.some(([sql]) => sql.startsWith('update "task_revisions"'))).toBe(
            false,
          );
        }
      } finally {
        query.mockRestore();
      }
      const beforeDiv = await db.select().from(taskProblemResults);
      const fromPrevious = await post(await problemInput(CURRENT, problems, "q04-div"));
      expect(fromPrevious.status).toBe(states[3] === "open" ? 201 : 409);
      if (states[3] !== "open") {
        expect(await db.select().from(taskProblemResults)).toEqual(beforeDiv);
      }
      if (change === "after") {
        const response = await post(
          await problemInput(currentHash, problems, "q04-div", undefined, current),
        );
        expect(response.status, await response.clone().text()).toBe(201);
        expect(await response.json()).toMatchObject({ passedProblems: 4, taskPassed: true });
      }
    },
  );

  it("前の版に problemSteps が無くても、今の版で解けない問題は書かずに断る", async () => {
    const old = await problemBundle(CURRENT, PROBLEMS);
    const currentHash = "c".repeat(64);
    const current = await problemBundle(currentHash, PROBLEMS, true);
    await db.batch([
      db
        .update(tasks)
        .set({
          contentHash: currentHash,
          definition: JSON.stringify(current.definition),
          bundle: JSON.stringify(current.bundle),
        })
        .where(eq(tasks.id, TASK_ID)),
      db
        .update(taskRevisions)
        .set({ definition: JSON.stringify(old.definition), bundle: JSON.stringify(old.bundle) })
        .where(eq(taskRevisions.taskId, TASK_ID)),
      db.insert(taskRevisions).values({
        taskId: TASK_ID,
        contentHash: currentHash,
        definition: JSON.stringify(current.definition),
        bundle: JSON.stringify(current.bundle),
      }),
      db.insert(lessons).values([
        { id: "video", sectionId: "unit", title: "計算の基礎", type: "slides", order: 0 },
        {
          id: "step-sub",
          sectionId: "unit",
          title: "問2 引く",
          type: "text",
          order: 1,
          problemTaskId: TASK_ID,
          problemId: "q02-sub",
        },
        {
          id: "step-add",
          sectionId: "unit",
          title: "問1 足す",
          type: "text",
          order: 2,
          problemTaskId: TASK_ID,
          problemId: "q01-add",
        },
      ]),
    ]);
    const response = await post(await problemInput(CURRENT, PROBLEMS, "q01-add", undefined, old));
    expect(response.status, await response.clone().text()).toBe(409);
    expect(await response.json()).toMatchObject({
      error: expect.stringContaining("この問題はまだ解けません"),
    });
    expect(await db.select().from(taskProblemResults)).toEqual([]);
    expect(await db.select().from(submissions)).toEqual([]);
  });

  it("今の版の definition が after だけでも、まだ解けない問題は書かずに断る", async () => {
    const current = await problemBundle(CURRENT, PROBLEMS, true);
    expect(current.definition).not.toHaveProperty("problemSteps");
    expect(current.bundle.manifest.problemSteps).toBe(true);
    await db.batch([
      db
        .update(tasks)
        .set({
          definition: JSON.stringify(current.definition),
          bundle: JSON.stringify(current.bundle),
        })
        .where(eq(tasks.id, TASK_ID)),
      db
        .update(taskRevisions)
        .set({
          definition: JSON.stringify(current.definition),
          bundle: JSON.stringify(current.bundle),
        })
        .where(eq(taskRevisions.taskId, TASK_ID)),
      db.insert(lessons).values([
        { id: "video", sectionId: "unit", title: "計算の基礎", type: "slides", order: 0 },
        {
          id: "step-sub",
          sectionId: "unit",
          title: "問2 引く",
          type: "text",
          order: 1,
          problemTaskId: TASK_ID,
          problemId: "q02-sub",
        },
        {
          id: "step-add",
          sectionId: "unit",
          title: "問1 足す",
          type: "text",
          order: 2,
          problemTaskId: TASK_ID,
          problemId: "q01-add",
        },
      ]),
    ]);
    const response = await post(
      await problemInput(CURRENT, PROBLEMS, "q01-add", undefined, current),
    );
    expect(response.status, await response.clone().text()).toBe(409);
    expect(await response.json()).toMatchObject({
      error: expect.stringContaining("この問題はまだ解けません"),
    });
    expect(await db.select().from(taskProblemResults)).toEqual([]);
    expect(await db.select().from(submissions)).toEqual([]);
  });

  const THIRD_PROBLEM = { id: "q03-mul", title: "掛ける" };

  async function useOriginalProblems(problems: typeof PROBLEMS) {
    const built = await problemBundle(CURRENT, problems);
    const version = {
      definition: JSON.stringify(built.definition),
      bundle: JSON.stringify(built.bundle),
    };
    await db.batch([
      db.update(tasks).set(version).where(eq(tasks.id, TASK_ID)),
      db.update(taskRevisions).set(version).where(eq(taskRevisions.taskId, TASK_ID)),
    ]);
  }

  it.each(["same", "changed", "missing", "unresolved"] as const)(
    "旧版の提出コードが相対 import する問題も照合する (%s)",
    async (change) => {
      const problems = [...PROBLEMS, THIRD_PROBLEM, { id: "q04-div", title: "割る" }];
      await useOriginalProblems(problems);
      const sources = [
        change === "unresolved" ? 'import "./missing";' : 'import "./q02-sub.js";',
        'export { value } from "./q03-mul";',
        'void import("./q01-add"); export const value = 1;',
      ];
      for (const [i, problem] of problems.slice(0, change === "missing" ? 2 : 3).entries()) {
        const response = await post(await problemInput(CURRENT, problems, problem.id, sources[i]));
        expect(response.status, await response.clone().text()).toBe(201);
      }
      const saved = await db.select().from(taskProblemResults);
      expect(saved.find((row) => row.problemId === "q01-add")?.problemDependencies).toEqual(
        change === "unresolved" ? null : ["q02-sub"],
      );
      expect(saved.find((row) => row.problemId === "q02-sub")?.problemDependencies).toEqual([
        "q03-mul",
      ]);
      const hash = await replaceProblems(
        problems,
        change === "changed" ? THIRD_PROBLEM.id : undefined,
      );
      if (change === "changed") {
        // 依存先だけ現行版で提出し直しても、旧版でその依存先を使った問題は引き継がない。
        const built = await problemBundle(hash, problems, false, THIRD_PROBLEM.id);
        const response = await post(
          await problemInput(hash, problems, THIRD_PROBLEM.id, sources[2], built),
        );
        expect(response.status, await response.clone().text()).toBe(201);
      }
      const result = await problemResults();
      expect(result.status, await result.clone().text()).toBe(200);
      const expected =
        change === "same"
          ? ["passed", "passed", "passed", "not-submitted"]
          : change === "changed"
            ? ["not-submitted", "not-submitted", "passed", "not-submitted"]
            : ["not-submitted", "not-submitted", "not-submitted", "not-submitted"];
      expect(await result.json()).toMatchObject({
        problems: expected.map((status) => ({ status })),
        taskPassed: false,
      });
      const list = await request(app(), env, "/api/tasks/for-stage/stage", { token });
      expect(await list.json()).toMatchObject({
        tasks: [
          { id: TASK_ID, problems_passed: expected.filter((status) => status === "passed").length },
          {},
        ],
      });
    },
  );

  it.each([`import(\`./\${name}\`);`, "import(name);", "require(name);"])(
    "依存が確定しない提出は現行版で数えるが旧版からは引き継がない (%s)",
    async (code) => {
      const input = await problemInput(CURRENT, PROBLEMS, "q01-add", code);
      const response = await post(input);
      expect(response.status, await response.clone().text()).toBe(201);
      expect(await response.json()).toMatchObject({ passedProblems: 1 });
      const [saved] = await db.select().from(taskProblemResults);
      expect(saved.problemDependencies).toBeNull();

      await replaceProblems(PROBLEMS);
      const result = await problemResults();
      expect(result.status, await result.clone().text()).toBe(200);
      expect(await result.json()).toMatchObject({
        passedProblems: 0,
        problems: [
          { id: "q01-add", status: "not-submitted" },
          { id: "q02-sub", status: "not-submitted" },
        ],
      });
    },
  );

  it.each(["tests", "mixed", "manual"] as const)(
    "未提出の問題が消えると、一覧の同時読み取りで課題の合格を一度だけ記録する (%s)",
    async (source) => {
      const problems = [...PROBLEMS, THIRD_PROBLEM];
      await useOriginalProblems(problems);
      if (source === "manual" || source === "mixed") {
        expect(
          (await manual(source === "manual" ? ["q01-add", "q02-sub"] : ["q01-add"])).status,
        ).toBe(200);
      }
      const submitted = source === "tests" ? PROBLEMS : source === "mixed" ? [PROBLEMS[1]] : [];
      for (const problem of submitted) {
        const response = await post(await problemInput(CURRENT, problems, problem.id));
        expect(response.status, await response.clone().text()).toBe(201);
      }
      expect(await db.select().from(submissions)).toEqual([]);
      const version = await replaceProblems(PROBLEMS);
      await db.update(tasks).set({ active: false }).where(eq(tasks.id, plain.input.taskId));
      await db
        .insert(lessons)
        .values({ id: "intro", sectionId: "unit", title: "入門", type: "text", order: 0 });
      await db
        .insert(lessonProgress)
        .values({ userId: "learner", lessonId: "intro", completed: true });
      await db.update(stages).set({ autoIssueCertificate: true }).where(eq(stages.id, "stage"));
      const [individual, stageList] = await Promise.all([
        problemResults(),
        request(app(), env, "/api/tasks/for-stage/stage", { token }),
      ]);
      expect(individual.status, await individual.clone().text()).toBe(200);
      expect(await individual.json()).toMatchObject({
        passedProblems: 2,
        totalProblems: 2,
        taskPassed: true,
      });
      expect(stageList.status, await stageList.clone().text()).toBe(200);
      expect(await stageList.json()).toMatchObject({
        tasks: [{ id: TASK_ID, status: "passed", problems_passed: 2 }],
      });
      expect(await (await problemResults()).json()).toMatchObject({ taskPassed: true });
      expect(await db.select().from(submissions)).toMatchObject([
        {
          taskId: TASK_ID,
          taskContentHash: version,
          verdict: "pass",
          reviewSource: source === "manual" ? "manual" : "tests",
          localResult: null,
        },
      ]);
      expect(await db.select().from(taskProgress)).toMatchObject([
        { taskId: TASK_ID, status: "passed" },
      ]);
      expect(await db.select().from(certificates)).toHaveLength(1);
      expect(await db.select().from(skillEvidence)).toHaveLength(source === "manual" ? 0 : 1);
    },
  );

  it.each(["problem-results", "for-stage"] as const)(
    "%s は引き継ぎの確定直前に手動完了を取り消しても、最新の件数を返す",
    async (endpoint) => {
      const problems = [...PROBLEMS, THIRD_PROBLEM];
      await useOriginalProblems(problems);
      expect((await manual(["q01-add"])).status).toBe(200);
      expect((await post(await problemInput(CURRENT, problems, "q02-sub"))).status).toBe(201);
      await replaceProblems(PROBLEMS);
      const review = taskSubmission.reviewTaskSubmission;
      const finalize = vi
        .spyOn(taskSubmission, "reviewTaskSubmission")
        .mockImplementationOnce(async (...args) => {
          expect((await manual(["q01-add"], true)).status).toBe(200);
          expect(await db.select().from(submissions)).toEqual([]);
          return review(...args);
        });
      try {
        const response =
          endpoint === "problem-results"
            ? await problemResults()
            : await request(app(), env, "/api/tasks/for-stage/stage", { token });
        expect(response.status, await response.clone().text()).toBe(200);
        const body = await response.json();
        if (endpoint === "problem-results") {
          expect(body).toMatchObject({
            taskPassed: false,
            passedProblems: 1,
            problems: [
              { id: "q01-add", status: "not-submitted" },
              { id: "q02-sub", status: "passed" },
            ],
          });
        } else {
          expect(body).toMatchObject({
            tasks: [{ id: TASK_ID, status: "not-started", problems_passed: 1 }, {}],
          });
        }
        expect(finalize).toHaveBeenCalledTimes(1);
        expect(await db.select().from(submissions)).toEqual([]);
      } finally {
        finalize.mockRestore();
      }
    },
  );

  it("前の動画と問題の完了で解放し、管理者による完了も数える", async () => {
    const input = await gatedInput(await setupProblemSteps());
    async function results() {
      const response = await problemResults();
      expect(response.status).toBe(200);
      return response.json();
    }
    const lockedVideo = await post(input);
    expect(lockedVideo.status).toBe(409);
    expect(await lockedVideo.json()).toMatchObject({
      error: "この問題はまだ解けません。先に「計算の基礎」を終えてください。",
    });
    expect(await results()).toMatchObject({
      gated: true,
      problems: [
        {
          id: "q02-sub",
          state: "locked-video",
          stepLessonId: "step-sub",
          afterLessonId: "video",
          afterTitle: "計算の基礎",
        },
        { id: "q01-add", state: "locked-video", stepLessonId: "step-add", afterLessonId: "video" },
      ],
    });

    await db
      .update(lessonProgress)
      .set({ completed: true })
      .where(eq(lessonProgress.lessonId, "video"));
    expect(await results()).toMatchObject({
      problems: [{ state: "open" }, { state: "locked-previous" }],
    });
    const lockedPrevious = await post(input);
    expect(lockedPrevious.status).toBe(409);
    expect(await lockedPrevious.json()).toMatchObject({
      error: "この問題はまだ解けません。先に「問2 引く」を提出してください。",
    });
    expect(await db.select().from(taskProblemResults)).toEqual([]);

    await db
      .update(lessonProgress)
      .set({ completed: false })
      .where(eq(lessonProgress.lessonId, "video"));
    expect((await manual(["q02-sub"])).status).toBe(200);
    expect(await stepProgress("step-sub")).toBeUndefined();
    expect(await results()).toMatchObject({
      problems: [{ state: "submitted", source: "manual" }, { state: "locked-video" }],
    });
    await db
      .update(lessonProgress)
      .set({ completed: true })
      .where(eq(lessonProgress.lessonId, "video"));
    await db.update(taskProblemResults).set({ contentHash: "old" });
    expect(await results()).toMatchObject({
      problems: [{ state: "open" }, { state: "locked-previous" }],
    });
    await db.update(taskProblemResults).set({ contentHash: CURRENT });
    const stage = await request(app(), env, "/api/tasks/for-stage/stage", { token });
    expect(stage.status).toBe(200);
    const refs = [
      {
        lessonId: "video",
        stageId: "stage",
        title: "計算の基礎",
        lessonType: "slides",
        accessible: true,
        completed: true,
        auto: true,
      },
    ];
    const stageBody = await json<{
      tasks: { id: string; problems?: Record<string, unknown>[] }[];
    }>(stage);
    expect(stageBody).toMatchObject({
      tasks: expect.arrayContaining([
        expect.objectContaining({
          id: TASK_ID,
          problems_total: 2,
          problems_passed: 1,
          problem_items: [
            expect.objectContaining({ id: "q01-add", state: "open" }),
            expect.objectContaining({
              id: "q02-sub",
              state: "submitted",
              resultSource: "manual",
              refs,
            }),
          ],
          problems: [
            {
              id: "q02-sub",
              title: "引く",
              label: "問2",
              stepLessonId: "step-sub",
              state: "submitted",
              refs,
              resultSource: "manual",
              firstPassedAt: expect.any(String),
            },
            {
              id: "q01-add",
              title: "足す",
              label: "問1",
              stepLessonId: "step-add",
              state: "open",
              refs,
            },
          ],
        }),
      ]),
    });
    for (const problem of stageBody.tasks.find((task) => task.id === TASK_ID)?.problems ?? []) {
      expect(problem).not.toHaveProperty("afterLessonId");
      expect(problem).not.toHaveProperty("afterTitle");
    }
    expect((await post(input)).status).toBe(201);
    expect(await stepProgress("step-add")).toBeUndefined();
    expect(await results()).toMatchObject({
      problems: [
        { state: "submitted", source: "manual" },
        { state: "submitted", source: "tests" },
      ],
    });
    const mixed = await request(app(), env, "/api/tasks/for-stage/stage", { token });
    expect(mixed.status).toBe(200);
    const { tasks: summaries } = await json<{ tasks: TaskSummary[] }>(mixed);
    const summary = summaries.find((task) => task.id === TASK_ID);
    expect(summary).toMatchObject({
      problems_passed: 2,
      problems: [
        { id: "q02-sub", state: "submitted", resultSource: "manual" },
        { id: "q01-add", state: "submitted", resultSource: "tests" },
      ],
      problem_items: [
        { id: "q01-add", state: "submitted", resultSource: "tests" },
        { id: "q02-sub", state: "submitted", resultSource: "manual" },
      ],
    });
    expect(summary?.problems?.[1]).not.toHaveProperty("manual");
    expect(summary?.problem_items?.[0]).not.toHaveProperty("manual");
    const old = await request(app(), env, `/api/tasks/bundle?taskId=${TASK_ID}&extension=0.10.1`, {
      token,
    });
    expect(old.status).toBe(426);
    expect(await old.json()).toMatchObject({ error: expect.stringContaining("0.12.0") });
    expect(
      (await request(app(), env, `/api/tasks/bundle?taskId=${TASK_ID}&extension=0.12.0`, { token }))
        .status,
    ).toBe(200);
  });

  it("セクションと課題をまたいで、最初の未完了レッスンが問題を止める", async () => {
    const input = await gatedInput(await setupProblemSteps());
    const earlierTaskId = `${STAGE_SLUG}/u01/earlier`;
    const earlierProblems = [PROBLEMS[0]];
    const earlier = await problemBundle(CURRENT, earlierProblems, true, undefined, earlierTaskId);
    const definition = JSON.stringify(earlier.definition);
    const bundle = JSON.stringify(earlier.bundle);
    await db.batch([
      db
        .insert(sections)
        .values({ id: "next-unit", stageId: "stage", title: "次の単元", order: 1 }),
      db.insert(lessons).values([
        { id: "intro-quiz", sectionId: "unit", title: "知識問題", type: "quiz", order: -2 },
        { id: "intro-text", sectionId: "unit", title: "まとめ", type: "text", order: -1 },
        {
          id: "earlier-step",
          sectionId: "unit",
          title: "別の課題の問題",
          type: "text",
          order: 3,
          problemTaskId: earlierTaskId,
          problemId: earlierProblems[0].id,
        },
        {
          id: "next-video",
          sectionId: "next-unit",
          title: "次の単元の動画",
          type: "video",
          order: 0,
        },
      ]),
      db.update(lessons).set({ sectionId: "next-unit" }).where(eq(lessons.id, "step-add")),
      db.insert(tasks).values({
        id: earlierTaskId,
        sectionId: "unit",
        title: "別の課題",
        kind: "basic",
        pattern: "calc",
        skills: { uses: [], assesses: ["calc"] },
        estimatedMinutes: 10,
        order: 2,
        contentHash: CURRENT,
        definition,
        bundle,
        active: true,
      }),
      db
        .insert(taskRevisions)
        .values({ taskId: earlierTaskId, contentHash: CURRENT, definition, bundle }),
    ]);

    async function expectStep(
      state: string,
      after?: { afterLessonId: string; afterTitle: string },
    ) {
      const results = await problemResults();
      const list = await request(app(), env, "/api/tasks/for-stage/stage", { token });
      expect(results.status, await results.clone().text()).toBe(200);
      expect(list.status, await list.clone().text()).toBe(200);
      const problem = { id: "q01-add", state, ...after };
      const expected = [{ id: "q02-sub" }, problem];
      const resultBody = await json<{ problems: Record<string, unknown>[] }>(results);
      const listBody = await json<{
        tasks: { id: string; problems?: Record<string, unknown>[] }[];
      }>(list);
      const listed = listBody.tasks.find((task) => task.id === TASK_ID);
      expect(resultBody.problems).toMatchObject(expected);
      expect(listed?.problems).toMatchObject(expected);
      expect(listed?.problems?.map((item) => item.state)).toEqual(
        resultBody.problems.map((item) => item.state),
      );
      const locked = resultBody.problems[1];
      const listedLocked = listed?.problems?.[1];
      if (after) {
        expect(locked).toMatchObject(after);
        expect(listedLocked).toMatchObject(after);
      } else {
        expect(locked).not.toHaveProperty("afterLessonId");
        expect(locked).not.toHaveProperty("afterTitle");
        expect(listedLocked).not.toHaveProperty("afterLessonId");
        expect(listedLocked).not.toHaveProperty("afterTitle");
      }
    }

    await expectStep("locked-video", { afterLessonId: "video", afterTitle: "計算の基礎" });
    await db
      .update(lessonProgress)
      .set({ completed: true })
      .where(eq(lessonProgress.lessonId, "video"));
    expect((await manual(["q02-sub"])).status).toBe(200);
    await expectStep("locked-previous", {
      afterLessonId: "earlier-step",
      afterTitle: "別の課題の問題",
    });
    const denied = await post(input);
    expect(denied.status, await denied.clone().text()).toBe(409);
    expect(await denied.json()).toMatchObject({
      error: "この問題はまだ解けません。先に「別の課題の問題」を提出してください。",
    });
    expect(
      await db.select().from(taskProblemResults).where(eq(taskProblemResults.problemId, "q01-add")),
    ).toEqual([]);

    expect((await manual(["q01-add"], false, earlierTaskId)).status).toBe(200);
    await expectStep("locked-video", { afterLessonId: "next-video", afterTitle: "次の単元の動画" });
    await db
      .insert(lessonProgress)
      .values({ userId: "learner", lessonId: "next-video", completed: true });
    await expectStep("open");

    const response = await post(input);
    expect(response.status, await response.clone().text()).toBe(201);
    await expectStep("submitted");
  });

  it("問題のレッスンの同期と手で済みは lesson_progress を書かず、完了は提出から返す", async () => {
    await setupProblemSteps();
    const sync = async (completed: boolean, updated_at: string, last_page: number) => {
      const result = await request(app(), env, "/api/lesson-progress", {
        method: "POST",
        token,
        body: JSON.stringify({
          rows: [{ lesson_id: "step-sub", completed, updated_at, last_page }],
        }),
      });
      expect(result.status, await result.clone().text()).toBe(200);
      expect(await result.json()).toMatchObject({ ok: true, written: 0 });
    };
    const listed = async () => {
      const progress = await request(app(), env, "/api/lesson-progress", { token });
      expect(progress.status).toBe(200);
      const { rows } = await json<{ rows: { lesson_id: string; completed: boolean }[] }>(progress);
      return rows.find((row) => row.lesson_id === "step-sub");
    };
    await sync(true, "2099-01-01T00:00:00Z", 2);
    expect(await stepProgress("step-sub")).toBeUndefined();
    expect(await db.select().from(studyActivity)).toEqual([]);

    expect((await manual(["q02-sub"])).status).toBe(200);
    expect(await stepProgress("step-sub")).toBeUndefined();
    expect(await listed()).toMatchObject({ completed: true });

    // 手元に残った写しは同期でも手で済みでも上書きしない。読みは提出を返す。
    await db.insert(lessonProgress).values({
      userId: "learner",
      lessonId: "step-sub",
      completed: false,
      lastPage: 4,
    });
    await sync(true, "2099-01-02T00:00:00Z", 9);
    expect(await stepProgress("step-sub")).toMatchObject({ completed: false, lastPage: 4 });
    expect(await listed()).toMatchObject({ completed: true });

    expect((await manual(["q02-sub"], true)).status).toBe(200);
    expect(await stepProgress("step-sub")).toMatchObject({ completed: false, lastPage: 4 });
    expect(await listed()).toMatchObject({ completed: false });
    await sync(false, "2099-01-03T00:00:00Z", 1);
    expect(await stepProgress("step-sub")).toMatchObject({ completed: false, lastPage: 4 });
    expect(await db.select().from(studyActivity)).toEqual([]);
  });

  it.each([true, false])(
    "旧版の提出は課題の合格済み状態 (%s) に応じてステップと完了に反映される",
    async (passed) => {
      const input = await gatedInput(await setupProblemSteps());
      expect((await manual(passed ? undefined : ["q02-sub"])).status).toBe(200);
      await db.update(taskProblemResults).set({ contentHash: "old" });
      await db.update(taskProgress).set({ contentHash: "old" });
      await db.delete(lessonProgress).where(eq(lessonProgress.lessonId, "step-sub"));
      await db.delete(lessonProgress).where(eq(lessonProgress.lessonId, "step-add"));
      if (!passed) {
        await db
          .update(lessonProgress)
          .set({ completed: true })
          .where(eq(lessonProgress.lessonId, "video"));
      }

      const problems = passed
        ? [{ state: "submitted" }, { state: "submitted" }]
        : [{ state: "open" }, { state: "locked-previous" }];
      const stage = await request(app(), env, "/api/tasks/for-stage/stage", { token });
      expect(stage.status).toBe(200);
      const stageTasks = ((await stage.json()) as { tasks: { id: string }[] }).tasks;
      expect(stageTasks.find(({ id }) => id === TASK_ID)).toMatchObject({
        problems_passed: passed ? 2 : 0,
        problems,
      });
      const results = await problemResults();
      expect(results.status).toBe(200);
      expect(await results.json()).toMatchObject({ problems });
      expect(await stepProgress("step-sub")).toBeUndefined();
      expect(await stepProgress("step-add")).toBeUndefined();

      // 端末から届いた問題のレッスンは捨てる。完了の読みは提出と課題の合格状態から決まる。
      const synced = await request(app(), env, "/api/lesson-progress", {
        method: "POST",
        token,
        body: JSON.stringify({
          rows: ["step-sub", "step-add"].map((lesson_id) => ({
            lesson_id,
            completed: !passed,
            updated_at: "2099-01-01T00:00:00Z",
          })),
        }),
      });
      expect(synced.status).toBe(200);
      expect(await synced.json()).toMatchObject({ ok: true, written: 0 });
      expect(await stepProgress("step-sub")).toBeUndefined();
      expect(await stepProgress("step-add")).toBeUndefined();
      const progress = await request(app(), env, "/api/lesson-progress", { token });
      expect(progress.status).toBe(200);
      const { rows } = await json<{ rows: { lesson_id: string; completed: boolean }[] }>(progress);
      for (const lessonId of ["step-sub", "step-add"]) {
        expect(rows.find((row) => row.lesson_id === lessonId)?.completed).toBe(
          passed ? true : undefined,
        );
      }

      expect((await post(input)).status).toBe(passed ? 201 : 409);
    },
  );

  it("進捗同期は削除済みレッスンの行を捨て、現存するレッスンの行を保存する", async () => {
    await setupProblemSteps();
    const synced = await request(app(), env, "/api/lesson-progress", {
      method: "POST",
      token,
      body: JSON.stringify({
        rows: ["removed-video", "video"].map((lesson_id) => ({
          lesson_id,
          completed: true,
          watched_sec: 60,
          updated_at: "2099-01-01T00:00:00Z",
        })),
      }),
    });
    expect(synced.status).toBe(200);
    expect(await synced.json()).toMatchObject({ ok: true, written: 1 });
    expect(await stepProgress("removed-video")).toBeUndefined();
    expect(await stepProgress("video")).toMatchObject({ completed: true, watchedSec: 60 });
  });

  it.each(["for-stage", "problem-results"] as const)(
    "%s は提出済みでも lesson_progress を書かず、再読込でも変えない",
    async (endpoint) => {
      await setupProblemSteps();
      expect((await manual()).status).toBe(200);
      await db.insert(lessonProgress).values({
        userId: "learner",
        lessonId: "step-add",
        completed: false,
        lastPage: 2,
      });
      const path =
        endpoint === "for-stage"
          ? "/api/tasks/for-stage/stage"
          : `/api/tasks/problem-results?taskId=${TASK_ID}`;
      const changes = database.sqlite.prepare("select total_changes() as n");
      const before = Number(changes.get()?.n);
      expect((await request(app(), env, path, { token })).status).toBe(200);
      expect(await stepProgress("step-sub")).toBeUndefined();
      expect(await stepProgress("step-add")).toMatchObject({ completed: false, lastPage: 2 });
      expect(Number(changes.get()?.n)).toBe(before);
      expect((await request(app(), env, path, { token })).status).toBe(200);
      expect(Number(changes.get()?.n)).toBe(before);
      const progress = await request(app(), env, "/api/lesson-progress", { token });
      expect(progress.status).toBe(200);
      const { rows } = await json<{ rows: { lesson_id: string; completed: boolean }[] }>(progress);
      expect(rows.find((row) => row.lesson_id === "step-sub")).toMatchObject({ completed: true });
      expect(rows.find((row) => row.lesson_id === "step-add")).toMatchObject({ completed: true });
    },
  );

  it("準備中の課題は件数を返し、ほかの課題の一覧を止めない", async () => {
    const input = await gatedInput(await setupProblemSteps());
    expect((await manual(["q02-sub"])).status).toBe(200);
    await db
      .update(lessons)
      .set({ problemTaskId: null, problemId: null })
      .where(eq(lessons.problemId, "q01-add"));
    const response = await request(app(), env, "/api/tasks/for-stage/stage", { token });
    expect(response.status).toBe(200);
    const view = await json<{ tasks: { id: string }[] }>(response);
    const pending = view.tasks.find((task) => task.id === TASK_ID);
    expect(pending).toMatchObject({ problems_total: 2, problems_passed: 1 });
    expect(pending).not.toHaveProperty("problems");
    expect(pending).toMatchObject({
      problem_items: [
        { id: "q01-add", state: "locked-video" },
        { id: "q02-sub", state: "submitted" },
      ],
    });
    expect(view.tasks.some((task) => task.id === plain.input.taskId)).toBe(true);
    expect((await problemResults()).status).toBe(503);
    expect((await post(input)).status).toBe(503);
  });

  it("manual合格の取消しで本人の問題の相談のレビュー待ちを消さない", async () => {
    await submitProblem("q01-add");
    await manual(["q02-sub"]);
    const consult = await problemInput(CURRENT, PROBLEMS, "q02-sub");
    consult.mode = "consult";
    consult.explanation = "架空の問題について相談します";
    consult.localResult.outcome = "failed";
    const response = await post(consult);
    expect(response.status).toBe(201);
    const { row } = await json<{ row: { id: string } }>(response);
    expect((await manual(["q02-sub"], true)).status).toBe(200);
    expect(await db.select().from(submissions)).toMatchObject([
      { id: row.id, verdict: null, submissionMode: "consult" },
    ]);
    expect((await db.select().from(taskProgress))[0]).toMatchObject({
      status: "instructor-pending",
      passedAt: null,
    });
  });

  it("AI 合格を人が確定しても同じ版の初回合格日は動かない", async () => {
    const firstPass = new Date("2026-10-05T00:00:00Z");
    await db.insert(taskProgress).values({
      userId: "learner",
      taskId: TASK_ID,
      status: "ai-passed",
      contentHash: CURRENT,
      updatedAt: firstPass,
    });
    await db
      .update(taskProgress)
      .set({ status: "passed", updatedAt: new Date("2026-10-10T00:00:00Z") })
      .where(eq(taskProgress.taskId, TASK_ID));
    expect(await db.select().from(taskProgress)).toMatchObject([
      { status: "passed", passedAt: firstPass },
    ]);
  });

  it("課題全体の既存提出を管理者が合格にすると、manual 合格と合格日を置き換える", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      const importedAt = new Date("2026-11-02T03:00:00Z");
      const solvedAt = new Date("2026-11-10T03:00:00Z");
      vi.setSystemTime(importedAt);
      await manual(undefined, false, plain.input.taskId);
      const learner = {
        id: "learner",
        role: "student" as const,
        name: "架空の受講者",
        email: null,
      };
      expect((await collectMemoMaterial(db, learner, "2026-11-02")).passedTaskCount).toBe(0);
      vi.setSystemTime(solvedAt);
      const [row] = await db
        .insert(submissions)
        .values({
          studentId: "learner",
          taskId: plain.input.taskId,
          taskContentHash: plain.bundle.contentHash,
          stageTitle: STAGE_TITLE,
          assignmentTitle: "ページ",
          code: "",
          submittedAt: solvedAt,
        })
        .returning({ id: submissions.id });
      await reviewTaskSubmission(
        db,
        { id: "teacher", role: "admin", name: "架空の管理者", email: null },
        row.id,
        "pass",
        "確認済み",
      );
      expect(
        (await db.select().from(taskProgress)).find((r) => r.taskId === plain.input.taskId),
      ).toMatchObject({ status: "passed", passedAt: solvedAt });
      expect(
        (await db.select().from(submissions)).filter((r) => r.taskId === plain.input.taskId),
      ).toMatchObject([{ id: row.id, reviewSource: "human" }]);
      expect(
        (await db.select().from(submissions)).filter((r) => r.reviewSource === "manual"),
      ).toEqual([]);
      expect((await collectMemoMaterial(db, learner, "2026-11-09")).passedTaskCount).toBe(1);
      const view = await readManualCompletion(db, "learner", "stage");
      expect(
        view.units.flatMap((u) => u.tasks).find((t) => t.id === plain.input.taskId),
      ).toMatchObject({ reviewSource: "human", manualReason: null });
    } finally {
      vi.useRealTimers();
    }
  });

  it.each(["human", "ai", "tests", null] as const)(
    "旧データにmanualと本人の合格(%s)が混在しても、育成メモは本人の合格を数える",
    async (source) => {
      const at = new Date("2026-11-10T03:00:00Z");
      await manual(undefined, false, plain.input.taskId);
      await db.insert(submissions).values({
        studentId: "learner",
        taskId: plain.input.taskId,
        taskContentHash: plain.bundle.contentHash,
        stageTitle: "架空のステージ",
        assignmentTitle: "架空の課題",
        code: "",
        verdict: "pass",
        reviewSource: source,
        attempt: 2,
        submittedAt: at,
        reviewedAt: at,
      });
      await db
        .update(taskProgress)
        .set({ passedAt: at })
        .where(eq(taskProgress.taskId, plain.input.taskId));
      const learner = {
        id: "learner",
        role: "student" as const,
        name: "架空の受講者",
        email: null,
      };
      expect((await collectMemoMaterial(db, learner, "2026-11-09")).passedTaskCount).toBe(1);
    },
  );

  it.each([false, true])(
    "途中のロック競合でも保存した分のステージと修了証を付け直す（取り消し=%s）",
    async (revoke) => {
      await db
        .insert(lessons)
        .values({ id: "partial-lesson", sectionId: "unit", title: "架空の課題文", type: "text" });
      await db
        .update(stages)
        .set({ requireAllLessons: false, requireQuizPass: false, autoIssueCertificate: true })
        .where(eq(stages.id, "stage"));
      await manual(undefined, false, plain.input.taskId);
      if (revoke) await manual();
      expect((await db.select().from(certificates)).length).toBe(revoke ? 1 : 0);
      await db.insert(resourceLocks).values({
        id: taskSubmissionLockId("learner", plain.input.taskId),
        holder: "another-request",
        expiresAt: new Date(Date.now() + 60_000),
      });
      const response = await request(
        app(),
        env,
        `/api/task-manual-completion${revoke ? "/revoke" : ""}`,
        {
          method: "POST",
          token: instructorToken,
          body: JSON.stringify({
            userId: "learner",
            stageId: "stage",
            items: [{ taskId: TASK_ID }, { taskId: plain.input.taskId }],
            reason: "架空の学習の引き継ぎ",
          }),
        },
      );
      expect(response.status).toBe(409);
      expect(await response.text()).toContain("一部は保存済みです");
      expect(
        (await db.select().from(submissions)).filter((r) => r.taskId === TASK_ID),
      ).toHaveLength(revoke ? 0 : 1);
      expect(
        (await db.select().from(submissions)).filter((r) => r.taskId === plain.input.taskId),
      ).toHaveLength(1);
      expect((await db.select().from(enrollments))[0].status).toBe(revoke ? "active" : "completed");
      expect(await db.select().from(certificates)).toHaveLength(revoke ? 0 : 1);
    },
  );

  it.each([false, true])(
    "途中停止後の付け直しが失敗しても元の409を返す（取り消し=%s）",
    async (revoke) => {
      if (revoke) {
        await manual();
        await manual(undefined, false, plain.input.taskId);
      }
      await db.insert(resourceLocks).values({
        id: taskSubmissionLockId("learner", plain.input.taskId),
        holder: "another-request",
        expiresAt: new Date(Date.now() + 60_000),
      });
      const reconcile = vi
        .spyOn(
          stageAutoComplete,
          revoke ? "reclaimAutoCertificatesIfUnmet" : "autoCompleteStagesIfMet",
        )
        .mockRejectedValueOnce(new Error("架空の付け直しエラー"));
      const logged = vi.spyOn(console, "error").mockImplementation(() => {
        /* 意図した付け直しの失敗ログを抑える。 */
      });
      try {
        const response = await request(
          app(),
          env,
          `/api/task-manual-completion${revoke ? "/revoke" : ""}`,
          {
            method: "POST",
            token: instructorToken,
            body: JSON.stringify({
              userId: "learner",
              stageId: "stage",
              items: [{ taskId: TASK_ID }, { taskId: plain.input.taskId }],
              reason: "架空の学習の引き継ぎ",
            }),
          },
        );
        expect(response.status).toBe(409);
        expect(await response.text()).toContain("一部は保存済みです");
        expect(reconcile).toHaveBeenCalledOnce();
      } finally {
        reconcile.mockRestore();
        logged.mockRestore();
      }
    },
  );

  async function replaceProblems(problems: typeof PROBLEMS, changedTest?: string) {
    const hash = "e".repeat(64);
    const built = await problemBundle(hash, problems, false, changedTest);
    await db.batch([
      db.insert(taskRevisions).values({
        taskId: TASK_ID,
        contentHash: hash,
        definition: JSON.stringify(built.definition),
        bundle: JSON.stringify(built.bundle),
      }),
      db
        .update(tasks)
        .set({
          contentHash: hash,
          definition: JSON.stringify(built.definition),
          bundle: JSON.stringify(built.bundle),
        })
        .where(eq(tasks.id, TASK_ID)),
    ]);
    return hash;
  }

  it("テストで合格した課題に増えた問題は未提出のまま", async () => {
    for (const { id } of PROBLEMS) await submitProblem(id);
    await replaceProblems([...PROBLEMS, { id: "q03-mul", title: "掛ける" }]);
    const response = await problemResults();
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
      taskPassed: true,
      passedProblems: 2,
      totalProblems: 3,
      problems: [
        { id: "q01-add", status: "passed", source: "tests" },
        { id: "q02-sub", status: "passed", source: "tests" },
        { id: "q03-mul", status: "not-submitted", source: null },
      ],
    });
  });

  it("問題IDが全て入れ替わったmanual合格を、課題単位で取り消せる", async () => {
    await manual();
    await replaceProblems([
      { id: "q11", title: "架空の新問1" },
      { id: "q12", title: "架空の新問2" },
    ]);
    const response = await manual(undefined, true);
    expect(response.status).toBe(200);
    expect(await db.select().from(taskProblemResults)).toEqual([]);
    expect(await db.select().from(submissions)).toEqual([]);
    expect(await db.select().from(taskProgress)).toEqual([]);
  });

  it("読み取りは現行版に無いmanualの数を返し、現行のmanualやtestsは混ぜない", async () => {
    await manual();
    await replaceProblems([
      { id: "q01-add", title: "架空の残る問" },
      { id: "q11", title: "架空の新問" },
    ]);
    const view = await json<import("@stella/shared/tasks/manual-completion").ManualCompletionView>(
      await request(app(), env, "/api/task-manual-completion?userId=learner&stageId=stage", {
        token: instructorToken,
      }),
    );
    expect(view.units.flatMap((u) => u.tasks).find((t) => t.id === TASK_ID)).toMatchObject({
      obsoleteManualProblems: 1,
    });
    expect(
      view.units.flatMap((u) => u.tasks).find((t) => t.id === plain.input.taskId),
    ).toMatchObject({ obsoleteManualProblems: 0 });
  });

  it("本人が合格した課題でも、現行版に無いmanualだけは課題単位で消せる", async () => {
    await manual(["q01-add"]);
    await submitProblem("q02-sub");
    await replaceProblems([
      { id: "q02-sub", title: "架空の本人の問" },
      { id: "q11", title: "架空の新問" },
    ]);
    const progress = await db.select().from(taskProgress);
    const passes = await db.select().from(submissions);
    const evidence = await db.select().from(skillEvidence);
    const response = await manual(undefined, true);
    expect(response.status).toBe(200);
    expect(await db.select().from(taskProblemResults)).toMatchObject([
      { problemId: "q02-sub", source: "tests" },
    ]);
    expect(await db.select().from(taskProblemResults)).toHaveLength(1);
    expect(await db.select().from(taskProgress)).toEqual(progress);
    expect(await db.select().from(submissions)).toEqual(passes);
    expect(await db.select().from(skillEvidence)).toEqual(evidence);
  });

  it("管理者以外は読み取り・済みにする・取消しがすべて403", async () => {
    expect(
      (
        await request(app(), env, "/api/task-manual-completion?userId=learner&stageId=stage", {
          token,
        })
      ).status,
    ).toBe(403);
    expect((await manual(undefined, false, TASK_ID, token)).status).toBe(403);
    expect((await manual(undefined, true, TASK_ID, token)).status).toBe(403);
  });

  it.each([undefined, "", "  "])("理由が空でも完了に変更できる (%j)", async (reason) => {
    const response = await request(app(), env, "/api/task-manual-completion", {
      method: "POST",
      token: instructorToken,
      body: JSON.stringify({
        userId: "learner",
        stageId: "stage",
        items: [{ taskId: TASK_ID }],
        reason,
      }),
    });
    expect(response.status, await response.clone().text()).toBe(200);
    expect(await response.json()).toMatchObject({ inserted: 2, passedTaskIds: [TASK_ID] });
    expect(await db.select().from(taskProblemResults)).toMatchObject([
      { source: "manual", manualReason: "", manualBy: "teacher" },
      { source: "manual", manualReason: "", manualBy: "teacher" },
    ]);
    expect(await db.select().from(submissions)).toMatchObject([
      { reviewSource: "manual", verdict: "pass", reviewNotes: "" },
    ]);
  });

  it("理由と対象を検証し、不正な指定では書き込まない", async () => {
    expect(
      (await manual(undefined, false, TASK_ID, instructorToken, "a".repeat(1001))).status,
    ).toBe(400);
    expect((await manual(undefined, false, "missing")).status).toBe(400);
    expect((await manual(["missing"])).status).toBe(400);
    expect((await manual(["q01-add"], false, plain.input.taskId)).status).toBe(400);
    await db.update(tasks).set({ variantOf: TASK_ID }).where(eq(tasks.id, plain.input.taskId));
    expect((await manual(undefined, false, plain.input.taskId)).status).toBe(400);
    // 存在しない利用者も、無効な利用者と同じく対象外。
    const missing = await request(app(), env, "/api/task-manual-completion", {
      method: "POST",
      token: instructorToken,
      body: JSON.stringify({
        userId: "missing",
        stageId: "stage",
        items: [{ taskId: TASK_ID }],
        reason: "確認済み",
      }),
    });
    expect(missing.status).toBe(400);
    const invalidItems = await request(app(), env, "/api/task-manual-completion", {
      method: "POST",
      token: instructorToken,
      body: JSON.stringify({
        userId: "learner",
        stageId: "stage",
        items: [{ taskId: TASK_ID }, { taskId: "missing" }],
        reason: "確認済み",
      }),
    });
    expect(invalidItems.status).toBe(400);
    await db.update(profiles).set({ disabled: true }).where(eq(profiles.id, "learner"));
    expect((await manual()).status).toBe(400);
    expect(await db.select().from(taskProblemResults)).toEqual([]);
  });

  it.each([
    [19, 1],
    [105, 2],
  ])(
    "%i課題の読み取りは課題IDのまとまりごとに3種類を取得する",
    async (taskCount, expectedQueries) => {
      const [template] = await db.select().from(tasks).where(eq(tasks.id, TASK_ID));
      for (let index = 2; index < taskCount; index++) {
        await db.insert(tasks).values({ ...template, id: `task-${index}`, order: index });
      }
      await manual(["q01-add"]);
      await submitProblem("q02-sub");
      const prepare = vi.spyOn(database.binding, "prepare");
      try {
        const view = await readManualCompletion(db, "learner", "stage");
        expect(view.units[0].tasks).toHaveLength(taskCount);
        expect(view.units[0].tasks.find((task) => task.id === TASK_ID)).toMatchObject({
          status: "passed",
          reviewSource: "tests",
          problems: [
            { id: "q01-add", source: "manual" },
            { id: "q02-sub", source: "tests" },
          ],
        });
        for (const table of ["task_progress", "submissions", "task_problem_results"]) {
          expect(
            prepare.mock.calls.filter(([sql]) => sql.includes(`from "${table}"`)),
          ).toHaveLength(expectedQueries);
        }
      } finally {
        prepare.mockRestore();
      }
    },
  );

  it("済みに数えない古い版の問題は、いまの版のmanualに置き換えられる", async () => {
    await submitProblem("q01-add", "export const previous = 1;\n");
    await db
      .update(taskProblemResults)
      .set({ contentHash: "old" })
      .where(eq(taskProblemResults.taskId, TASK_ID));
    const before = await readManualCompletion(db, "learner", "stage");
    expect(before.units[0].tasks[0].problems[0].status).toBe("not-submitted");
    expect(await (await manual(["q01-add"])).json()).toEqual({
      inserted: 1,
      skipped: 0,
      passedTaskIds: [],
    });
    expect(await db.select().from(taskProblemResults)).toMatchObject([
      {
        problemId: "q01-add",
        contentHash: CURRENT,
        source: "manual",
        code: "",
        sha256: "",
        path: "src/q01-add.ts",
        manualReason: "別の学習環境で確認済み",
        manualBy: "teacher",
        manualAt: expect.any(Date),
      },
    ]);
    const after = await readManualCompletion(db, "learner", "stage");
    expect(after.units[0].tasks[0].problems[0]).toMatchObject({
      status: "passed",
      source: "manual",
    });
    const [audit] = await db
      .select()
      .from(auditLogs)
      .where(eq(auditLogs.action, "task_manual_complete"));
    expect(audit.metadata).toEqual({
      user_id: "learner",
      stage_id: "stage",
      task_ids: [TASK_ID],
      problem_count: 1,
      reason: "別の学習環境で確認済み",
    });
  });

  it.each([false, true])(
    "ロックが取れないとき、一部保存済みかどうかを案内する（保存済み=%s）",
    async (partial) => {
      await db.insert(resourceLocks).values({
        id: taskSubmissionLockId("learner", partial ? plain.input.taskId : TASK_ID),
        holder: "another-request",
        expiresAt: new Date(Date.now() + 60_000),
      });
      const response = await request(app(), env, "/api/task-manual-completion", {
        method: "POST",
        token: instructorToken,
        body: JSON.stringify({
          userId: "learner",
          stageId: "stage",
          items: [{ taskId: TASK_ID }, { taskId: plain.input.taskId }],
          reason: "別の学習環境で確認済み",
        }),
      });
      expect(response.status).toBe(409);
      expect(await response.text()).toContain(
        partial
          ? "一部は保存済みです。一覧を読み込み直してから、残りをもう一度操作してください"
          : "別の提出・レビューを保存中です。もう一度操作してください",
      );
      expect(await db.select().from(taskProblemResults)).toHaveLength(partial ? 2 : 0);
    },
  );

  it("一部だけ手で済みにすると、コードを返さずstatus passedと出所を返す", async () => {
    const response = await manual(["q01-add"]);
    expect(response.status, await response.clone().text()).toBe(200);
    expect(await response.json()).toEqual({ inserted: 1, skipped: 0, passedTaskIds: [] });
    expect(await db.select().from(submissions)).toEqual([]);
    expect(await db.select().from(taskProblemResults)).toMatchObject([
      {
        source: "manual",
        manualReason: "別の学習環境で確認済み",
        manualBy: "teacher",
        code: "",
        sha256: "",
        path: "src/q01-add.ts",
        contentHash: CURRENT,
      },
    ]);
    const result = await json<{ problems: Record<string, unknown>[] }>(
      await request(app(), env, `/api/tasks/problem-results?taskId=${TASK_ID}`, { token }),
    );
    expect(result.problems).toMatchObject([
      { status: "passed", source: "manual" },
      { status: "not-submitted", source: null },
    ]);
    const admin = await json<{ units: { tasks: { problems: Record<string, unknown>[] }[] }[] }>(
      await request(app(), env, "/api/task-manual-completion?userId=learner&stageId=stage", {
        token: instructorToken,
      }),
    );
    expect(admin.units[0].tasks[0].problems[0]).toMatchObject({
      manualByName: "講師",
      manualReason: "別の学習環境で確認済み",
      manualAt: expect.any(String),
    });
    expect(JSON.stringify(admin)).not.toContain('"code"');
    expect((await manual(["q01-add"])).status).toBe(200);
    expect(await db.select().from(taskProblemResults)).toHaveLength(1);
  });

  it("全問の手動完了は課題に数えるが証拠・AI・レビュー待ちを作らず、ファイルも返さない", async () => {
    const response = await manual();
    expect(response.status, await response.clone().text()).toBe(200);
    expect(await response.json()).toEqual({ inserted: 2, skipped: 0, passedTaskIds: [TASK_ID] });
    const [row] = await db.select().from(submissions);
    expect(row).toMatchObject({
      reviewSource: "manual",
      verdict: "pass",
      reviewerId: "teacher",
      reviewNotes: "別の学習環境で確認済み",
      aiReviewStatus: null,
    });
    expect(await db.select().from(skillEvidence)).toEqual([]);
    expect(await db.select().from(submissionReviews)).toEqual([]);
    expect(await db.select().from(aiReviewJobs)).toEqual([]);
    expect((await taskCompletionCounts(db, "stage", ["learner"])).passed.get("learner")).toEqual(
      new Set([TASK_ID]),
    );
    expect(await readSubmissionFiles(db, env, row.id)).toEqual([]);
    const listed = await json<{ tasks: Record<string, unknown>[] }>(
      await request(app(), env, "/api/tasks/for-stage/stage", { token }),
    );
    expect(listed.tasks.find((task) => task.id === TASK_ID)).toMatchObject({
      problems_passed: 2,
      problem_items: [
        { id: "q01-add", state: "submitted", resultSource: "manual" },
        { id: "q02-sub", state: "submitted", resultSource: "manual" },
      ],
      status: "passed",
    });
    const board = await request(app(), env, `/api/review-desk/task-board?taskId=${TASK_ID}`, {
      token: instructorToken,
    });
    expect(board.status, await board.clone().text()).toBe(200);
    expect(await board.json()).toMatchObject({
      submissions: [{ reviewSource: "manual", verdict: "pass" }],
    });
    const gradebook = await request(app(), env, "/api/certificates/gradebook/stage", {
      token: instructorToken,
    });
    expect(gradebook.status, await gradebook.clone().text()).toBe(200);
    const gradebookBody = await json<{ gradebook: { rows: GradebookEntry[] } }>(gradebook);
    expect(gradebookBody).toMatchObject({
      gradebook: {
        rows: [
          {
            completion: { passed_assignments: 1 },
          },
        ],
      },
    });
    const gradebookRow = gradebookBody.gradebook.rows[0];
    expect(gradebookRow).not.toHaveProperty("manual_tasks");
    expect(gradebookRow).not.toHaveProperty("manual_problems");
    const completion = gradebookRow.completion;
    expect(completion).not.toHaveProperty("manual_tasks");
    expect(completion).not.toHaveProperty("manual_problems");
    for (const url of ["/api/certificates/completion/stage", "/api/certificates/completions"]) {
      const learnerCompletion = await request(app(), env, url, { token });
      expect(learnerCompletion.status).toBe(200);
      const body = await json<{ completion?: StageCompletion; completions?: StageCompletion[] }>(
        learnerCompletion,
      );
      const row = body.completion ?? body.completions?.[0];
      expect(row).toMatchObject({ passed_assignments: 1 });
      expect(row).not.toHaveProperty("manual_tasks");
      expect(row).not.toHaveProperty("manual_problems");
    }
    const listedSubmissions = await request(app(), env, "/api/submissions", {
      token: instructorToken,
    });
    expect(listedSubmissions.status).toBe(200);
    expect(await listedSubmissions.json()).toMatchObject({
      rows: [{ review_source: "manual", verdict: "pass" }],
    });
    const staffDetail = await request(app(), env, `/api/submissions/${row.id}`, {
      token: instructorToken,
    });
    expect(await staffDetail.json()).toMatchObject({
      row: { review_source: "manual", review_notes: "別の学習環境で確認済み", stage_id: "stage" },
    });
    const mine = await request(app(), env, "/api/submissions/mine", { token });
    expect(await mine.json()).toMatchObject({
      rows: [{ review_source: "manual", review_notes: "" }],
    });
    const detail = await request(app(), env, `/api/submissions/${row.id}`, { token });
    expect(detail.status, await detail.clone().text()).toBe(200);
    expect(await detail.json()).toMatchObject({
      row: { review_source: "manual", review_notes: "" },
    });
  });

  /** 保存のロックを離したところでテスト確定だけを止め、競合の窓を再現する。 */
  async function pendingProblemCompletion() {
    expect((await manual(["q01-add"])).status).toBe(200);
    const finalize = vi
      .spyOn(taskSubmission, "reviewTaskSubmission")
      .mockImplementationOnce(async () => {
        const [pending] = await db.select().from(submissions);
        return pending;
      });
    try {
      await submitProblem("q02-sub");
      expect(finalize).toHaveBeenCalledTimes(1);
      const [pending] = await db.select().from(submissions);
      expect(pending).toMatchObject({
        verdict: null,
        submissionMode: "submit",
        aiReviewStatus: null,
      });
      return pending.id;
    } finally {
      finalize.mockRestore();
    }
  }

  const learnerCaller = {
    id: "learner",
    role: "student" as const,
    name: "架空の受講者",
    email: null,
  };

  it("最後の問題の保存と確定の間にmanualを取り消しても、合格・証拠・確認待ちを残さない", async () => {
    const pendingId = await pendingProblemCompletion();
    expect((await manual(["q01-add"], true)).status).toBe(200);
    // 取り消し自体で、全問がそろったときの未確定の提出を捨てる。
    expect(await db.select().from(submissions)).toEqual([]);
    await expect(
      reviewTaskSubmission(db, learnerCaller, pendingId, "pass", "", "tests"),
    ).rejects.toMatchObject({ status: 404 });
    expect(await db.select().from(skillEvidence)).toEqual([]);
    expect(await db.select().from(taskProblemResults)).toMatchObject([
      { problemId: "q02-sub", source: "tests" },
    ]);
    expect((await db.select().from(taskProgress))[0]).toMatchObject({
      status: "not-started",
      passedAt: null,
    });
  });

  it("テスト確定もロック内で問題を数え直し、欠けていれば未確定の提出を捨てる", async () => {
    const pendingId = await pendingProblemCompletion();
    // 古い取り消し処理が先に動いた場合にも、確定側だけで誤合格を防ぐ。
    await db.delete(taskProblemResults).where(eq(taskProblemResults.problemId, "q01-add"));
    await expect(
      reviewTaskSubmission(db, learnerCaller, pendingId, "pass", "", "tests"),
    ).rejects.toMatchObject({ status: 409 });
    expect(await db.select().from(submissions)).toEqual([]);
    expect(await db.select().from(skillEvidence)).toEqual([]);
    expect((await db.select().from(taskProgress))[0]).toMatchObject({
      status: "not-started",
      passedAt: null,
    });
  });

  it("成績台帳は問題の完了記録を追加で読まず、課題の合格を数える", async () => {
    const problems = Array.from({ length: 168 }, (_, index) => ({
      id: `q${index}`,
      title: `架空の問題${index}`,
    }));
    const built = await problemBundle(CURRENT, problems);
    await db
      .update(tasks)
      .set({ definition: JSON.stringify(built.definition), bundle: JSON.stringify(built.bundle) })
      .where(eq(tasks.id, TASK_ID));
    expect((await manual()).status).toBe(200);
    const prepare = vi.spyOn(database.binding, "prepare");
    try {
      const response = await request(app(), env, "/api/certificates/gradebook/stage", {
        token: instructorToken,
      });
      expect(response.status).toBe(200);
      expect(await response.json()).toMatchObject({
        gradebook: { rows: [{ completion: { passed_assignments: 1 } }] },
      });
      expect(
        prepare.mock.calls.some(([query]) => query.includes('from "task_problem_results"')),
      ).toBe(false);
    } finally {
      prepare.mockRestore();
    }
  });

  it("残りを本人が解けばtestsで合格し、問題ごとの出所は残る。tests合格内のmanualは取消せない", async () => {
    await manual(["q01-add"]);
    expect(await submitProblem("q02-sub")).toMatchObject({ taskPassed: true });
    const [row] = await db.select().from(submissions);
    expect(row.reviewSource).toBe("tests");
    expect(await db.select().from(taskProblemResults)).toMatchObject([
      { source: "manual" },
      { source: "tests" },
    ]);
    expect(await db.select().from(skillEvidence)).toHaveLength(1);
    const files = await readSubmissionFiles(db, env, row.id);
    expect(files.map((file) => file.path)).toEqual(["src/q02-sub.ts"]);
    const response = await manual(["q01-add"], true);
    expect(response.status).toBe(409);
    expect(await response.json()).toMatchObject({
      deleted: 0,
      blocked: [{ taskId: TASK_ID, reason: expect.stringContaining("本人の提出") }],
    });
    expect(await db.select().from(taskProblemResults)).toHaveLength(2);
  });

  it("手で済みの問題を本人が解くとtestsになり、管理者はテスト済みのコードを上書きできない", async () => {
    await manual(["q01-add"]);
    await submitProblem("q01-add", "export const mine = 7;\n");
    const [row] = await db.select().from(taskProblemResults);
    expect(row).toMatchObject({
      source: "tests",
      manualReason: null,
      manualBy: null,
      manualAt: null,
      code: "export const mine = 7;\n",
    });
    expect(row.sha256).not.toBe("");
    expect(await (await manual(["q01-add"])).json()).toMatchObject({ inserted: 0, skipped: 1 });
    expect((await db.select().from(taskProblemResults))[0]).toEqual(row);
  });

  it("取消しはmanualだけを消し、manual合格と合格日を戻す", async () => {
    await submitProblem("q01-add");
    await manual(["q02-sub"]);
    expect((await db.select().from(taskProgress))[0]).toMatchObject({
      status: "passed",
      passedAt: expect.any(Date),
    });
    // 問題を明示した取り消しは、テスト済みを blocked として返す。
    const response = await manual(["q01-add", "q02-sub"], true);
    expect(response.status).toBe(409);
    expect(await response.json()).toMatchObject({
      deleted: 1,
      blocked: [{ problemId: "q01-add" }],
    });
    expect(await db.select().from(taskProblemResults)).toMatchObject([
      { problemId: "q01-add", source: "tests" },
    ]);
    expect(await db.select().from(submissions)).toEqual([]);
    expect(await db.select().from(taskProgress)).toMatchObject([
      {
        taskId: TASK_ID,
        userId: "learner",
        status: "not-started",
        contentHash: CURRENT,
        passedAt: null,
      },
    ]);
  });

  it("問題のない課題も済みにして取り消せる。受講開始前でも進捗を保存できる", async () => {
    await db.delete(enrollments);
    const response = await manual(undefined, false, plain.input.taskId);
    expect(response.status, await response.clone().text()).toBe(200);
    expect(await response.json()).toMatchObject({
      inserted: 1,
      passedTaskIds: [plain.input.taskId],
    });
    expect((await manual(undefined, false, plain.input.taskId)).status).toBe(200);
    expect(await db.select().from(submissions)).toHaveLength(1);
    await db.insert(enrollments).values({ userId: "learner", stageId: "stage", status: "active" });
    expect((await taskCompletionCounts(db, "stage", ["learner"])).passed.get("learner")).toEqual(
      new Set([plain.input.taskId]),
    );
    expect((await manual(undefined, true, plain.input.taskId)).status).toBe(200);
    expect(await db.select().from(submissions)).toEqual([]);
    expect(await db.select().from(taskProgress)).toEqual([]);
  });

  it("1300問を100バインド以内の文で保存・取消しし、監査に問題IDを列挙しない", async () => {
    const problems = Array.from({ length: 1300 }, (_, index) => ({
      id: `q${index}`,
      title: `問題${index}`,
    }));
    const built = await problemBundle(CURRENT, problems);
    await db
      .update(tasks)
      .set({ definition: JSON.stringify(built.definition), bundle: JSON.stringify(built.bundle) })
      .where(eq(tasks.id, TASK_ID));
    const response = await manual();
    expect(response.status, await response.clone().text()).toBe(200);
    expect(await response.json()).toMatchObject({ inserted: 1300, passedTaskIds: [TASK_ID] });
    expect(await db.select().from(taskProblemResults)).toHaveLength(1300);
    const [audit] = await db
      .select()
      .from(auditLogs)
      .where(eq(auditLogs.action, "task_manual_complete"));
    expect(audit.metadata).toMatchObject({
      user_id: "learner",
      stage_id: "stage",
      task_ids: [TASK_ID],
      problem_count: 1300,
      reason: "別の学習環境で確認済み",
    });
    expect(JSON.stringify(audit.metadata)).not.toContain("q1299");
    expect(await (await manual(undefined, true)).json()).toEqual({ deleted: 1300, blocked: [] });
    expect(await db.select().from(taskProblemResults)).toEqual([]);
    expect(await db.select().from(taskProgress)).toEqual([]);
    expect(
      await db.select().from(auditLogs).where(eq(auditLogs.action, "task_manual_revoke")),
    ).toHaveLength(1);
  });

  it("ステージ完了と自動修了証を、手で済みの取消しで戻す", async () => {
    await db
      .insert(lessons)
      .values({ id: "lesson", sectionId: "unit", title: "課題文", type: "text" });
    await db
      .update(stages)
      .set({
        requireAllLessons: false,
        requireQuizPass: false,
        requireAssignmentPass: true,
        autoIssueCertificate: true,
      })
      .where(eq(stages.id, "stage"));
    await manual(undefined, false, plain.input.taskId);
    await manual();
    expect((await db.select().from(enrollments))[0].status).toBe("completed");
    expect(await db.select().from(certificates)).toHaveLength(1);
    expect((await manual(["q01-add"], true)).status).toBe(200);
    expect((await db.select().from(enrollments))[0].status).toBe("active");
    expect(await db.select().from(certificates)).toEqual([]);
  });

  it("manual合格は日ごとの活動と週の合格件数には含めない", async () => {
    await manual();
    const learner = { id: "learner", role: "student" as const, name: "架空の受講者", email: null };
    const [row] = await db.select().from(submissions);
    // 週内の合格・提出として置いた手動行も、その日の取り組みとしては数えない。
    const at = new Date("2026-11-10T03:00:00Z");
    await db
      .update(submissions)
      .set({ submittedAt: at, reviewedAt: at })
      .where(eq(submissions.id, row.id));
    await db.update(taskProgress).set({ passedAt: at }).where(eq(taskProgress.taskId, TASK_ID));
    const material = await collectMemoMaterial(db, learner, "2026-11-09");
    expect(material.activity.activeDays).toBe(0);
    expect(material.activity.submissions).toBe(0);
    expect(material.passedTaskCount).toBe(0);
  });

  it("問題が揃うまで課題の提出を作らず、最後の問題でテスト確定する", async () => {
    const localResult = await request(app(), env, "/api/tasks/local-result", {
      method: "POST",
      token,
      body: JSON.stringify({ taskId: TASK_ID, contentHash: CURRENT, outcome: "passed" }),
    });
    expect(localResult.status, await localResult.clone().text()).toBe(200);
    expect(await db.select().from(taskLocalRuns)).toMatchObject([
      { taskId: TASK_ID, passedRuns: 1 },
    ]);
    expect(await db.select().from(taskProgress)).toEqual([]);

    const first = await submitProblem("q01-add", "export const add = 1;\n");
    expect(first).toEqual({
      problemId: "q01-add",
      passedProblems: 1,
      totalProblems: 2,
      taskPassed: false,
    });
    expect(await db.select().from(submissions)).toEqual([]);
    expect(await db.select().from(aiReviewJobs)).toEqual([]);
    expect(await db.select().from(notifications)).toEqual([]);
    const saved = await db.select().from(taskProblemResults);
    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({
      userId: "learner",
      problemId: "q01-add",
      attempts: 1,
      contentHash: CURRENT,
      path: "src/q01-add.ts",
      code: "export const add = 1;\n",
    });
    const passedAt = saved[0]?.firstPassedAt.getTime();
    expect(await db.select().from(taskProgress)).toEqual([]);

    const again = await submitProblem("q01-add", "export const add = 2;\n");
    expect(again.taskPassed).toBe(false);
    expect(await db.select().from(submissions)).toEqual([]);
    const resubmitted = (await db.select().from(taskProblemResults))[0];
    expect(resubmitted?.attempts).toBe(2);
    expect(resubmitted?.firstPassedAt.getTime()).toBe(passedAt);
    expect(resubmitted?.code).toBe("export const add = 2;\n");

    const stage = await json<{ tasks: Record<string, unknown>[] }>(
      await request(app(), env, "/api/tasks/for-stage/stage", { token }),
    );
    const problemTask = stage.tasks.find((task) => task.id === TASK_ID);
    const plainTask = stage.tasks.find((task) => task.id === plain.input.taskId);
    expect(problemTask).toMatchObject({
      status: "not-started",
      problems_total: 2,
      problems_passed: 1,
    });
    expect(plainTask).not.toHaveProperty("problems_total");
    expect(plainTask).not.toHaveProperty("problems_passed");

    const done = await submitProblem("q02-sub", "export const sub = 1;\n");
    expect(done).toEqual({
      problemId: "q02-sub",
      passedProblems: 2,
      totalProblems: 2,
      taskPassed: true,
    });
    const rows = await db.select().from(submissions);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      reviewSource: "tests",
      verdict: "pass",
      reviewerId: null,
      aiReviewStatus: null,
      explanation: "",
      submissionMode: "submit",
    });
    expect(await db.select().from(aiReviewJobs)).toEqual([]);
    expect(await db.select().from(notifications)).toEqual([]);
    expect((await db.select().from(taskProgress))[0]?.status).toBe("passed");
    expect(await db.select().from(submissionReviews)).toEqual([]);
    expect(await db.select().from(skillEvidence)).toMatchObject([
      { userId: "learner", skillId: "calc", level: "independent" },
    ]);

    await db.insert(taskProblemResults).values({
      userId: "other",
      taskId: TASK_ID,
      problemId: "q09-leak",
      contentHash: CURRENT,
      path: "src/q09-leak.ts",
      code: "LEAKED-OTHER",
      sha256: "b".repeat(64),
      attempts: 1,
      firstPassedAt: new Date(),
      updatedAt: new Date(),
    });
    const detail = await json<{ row: { code: string; files: { path: string }[] } }>(
      await request(app(), env, `/api/submissions/${rows[0]?.id}`, { token: instructorToken }),
    );
    expect(detail.row.files.map((file) => file.path).sort()).toEqual([
      "src/q01-add.ts",
      "src/q02-sub.ts",
    ]);
    expect(detail.row.code).toContain("export const add = 2;");
    expect(detail.row.code).toContain("export const sub = 1;");
    expect(detail.row.code).not.toContain("LEAKED-OTHER");
    expect(objects.size).toBe(0);

    const listed = await json<{
      problems: { id: string; status: string; firstPassedAt: string | null }[];
      passedProblems: number;
      totalProblems: number;
      taskPassed: boolean;
    }>(
      await request(
        app(),
        env,
        `/api/tasks/problem-results?taskId=${encodeURIComponent(TASK_ID)}`,
        { token },
      ),
    );
    expect(listed.taskPassed).toBe(true);
    expect(listed.passedProblems).toBe(2);
    expect(listed.totalProblems).toBe(2);
    expect(listed.problems.map((problem) => problem.id)).toEqual(["q01-add", "q02-sub"]);
    expect(
      listed.problems.every((problem) => problem.status === "passed" && problem.firstPassedAt),
    ).toBe(true);

    await submitProblem("q02-sub", "export const sub = 3;\n");
    expect(await db.select().from(submissions)).toHaveLength(1);
    expect(await db.select().from(submissionReviews)).toHaveLength(0);
    const second = (await db.select().from(taskProblemResults)).find(
      (row) => row.problemId === "q02-sub",
    );
    expect(second?.attempts).toBe(2);
    expect(second?.code).toBe("export const sub = 3;\n");
  });

  it("最後の問題の提出で課題が合格したら、そのステージの修了を判定する", async () => {
    const complete = vi.spyOn(stageAutoComplete, "autoCompleteStagesIfMet");
    try {
      await submitProblem("q01-add");
      expect(complete).not.toHaveBeenCalled();
      await submitProblem("q02-sub");
      expect(complete).toHaveBeenCalledTimes(1);
      expect(complete).toHaveBeenCalledWith(expect.anything(), {
        actor: { id: "learner", role: "student", name: "受講者", email: null },
        userId: "learner",
        stageIds: ["stage"],
      });
    } finally {
      complete.mockRestore();
    }
  });

  it("テストで確定しても submission_reviews に行が増えず、人の訂正は通る", async () => {
    await submitProblem("q01-add");
    await submitProblem("q02-sub");
    expect(await db.select().from(submissionReviews)).toEqual([]);
    const [row] = await db.select().from(submissions);
    const [before] = await db.select().from(taskProgress);
    expect(before?.status).toBe("passed");
    expect(before?.passedAt).toBeInstanceOf(Date);
    if (!row) throw new Error("提出がありません");
    await reviewTaskSubmission(
      db,
      { id: "teacher", role: "admin", name: "講師", email: null },
      row.id,
      "resubmit",
      "訂正",
    );
    expect(await db.select().from(submissionReviews)).toMatchObject([
      { source: "human", verdict: "resubmit", reviewerId: "teacher" },
    ]);
    const [after] = await db.select().from(taskProgress);
    expect(after?.status).toBe("resubmit");
    expect(after?.passedAt?.getTime()).toBe(before?.passedAt?.getTime());
  });

  it("照合に落ちた提出は何も記録しない", async () => {
    const cases: Array<(input: TaskSubmissionInput) => void> = [
      (input) => {
        input.localResult.outcome = "failed";
        input.localResult.steps = input.localResult.steps.map((item) =>
          item.id === "test" ? { ...item, status: "failed" } : item,
        );
      },
      (input) => {
        input.protected = input.protected.map((file) => ({ ...file, sha256: "b".repeat(64) }));
        input.localResult.protected = input.protected;
      },
      (input) => {
        input.problemId = "q99-missing";
        input.localResult.problemId = "q99-missing";
        input.files[0].path = "src/q99-missing.ts";
        input.localResult.files[0].path = "src/q99-missing.ts";
      },
      (input) => {
        input.files[0].path = "src/q02-sub.ts";
        input.localResult.files[0].path = "src/q02-sub.ts";
      },
      (input) => {
        const source = "a".repeat(64 * 1024 + 1);
        input.files[0].content = Buffer.from(source).toString("base64");
      },
    ];
    for (const tweak of cases) {
      const input = await problemInput(CURRENT, PROBLEMS, "q01-add", "export const add = 1;\n");
      tweak(input);
      if (tweak === cases[4]) {
        const bytes = new TextEncoder().encode("a".repeat(64 * 1024 + 1));
        input.localResult.files[0].sha256 = await hashBytes(bytes);
        input.localResult.files[0].bytes = bytes.length;
      }
      const response = await post(input);
      expect(response.status, await response.clone().text()).toBe(400);
    }
    const { problemId: _problemId, ...missing } = await problemInput(CURRENT, PROBLEMS, "q01-add");
    const rejected = await post(missing);
    expect(rejected.status).toBe(410);
    expect(await rejected.json()).toMatchObject({
      error: "課題を開き直し、問題ごとに提出または相談してください",
    });
    expect(await db.select().from(taskProblemResults)).toEqual([]);
    expect(await db.select().from(submissions)).toEqual([]);
    expect(await db.select().from(taskProgress)).toEqual([]);
    expect(await db.select().from(aiReviewJobs)).toEqual([]);
  });

  it("受講していない課題は 404、知らない版は 409、古い版も 409", async () => {
    const input = await problemInput(CURRENT, PROBLEMS, "q01-add");
    expect((await post(input, otherToken)).status).toBe(404);
    expect(
      (
        await request(
          app(),
          env,
          `/api/tasks/problem-results?taskId=${encodeURIComponent(TASK_ID)}`,
          {
            token: otherToken,
          },
        )
      ).status,
    ).toBe(404);
    expect(
      (await request(app(), env, "/api/tasks/problem-results?taskId=missing", { token })).status,
    ).toBe(404);
    expect(
      (
        await request(app(), env, `/api/tasks/problem-results?taskId=${plain.input.taskId}`, {
          token,
        })
      ).status,
    ).toBe(404);

    const unknown = await problemInput(CURRENT, PROBLEMS, "q01-add");
    unknown.contentHash = "c".repeat(64);
    expect((await post(unknown)).status).toBe(409);

    const oldHash = "b".repeat(64);
    const oldProblems = [...PROBLEMS, { id: "q03-old", title: "旧問" }];
    const old = await problemBundle(oldHash, oldProblems);
    await db.insert(taskRevisions).values({
      taskId: TASK_ID,
      contentHash: oldHash,
      definition: JSON.stringify(old.definition),
      bundle: JSON.stringify(old.bundle),
    });
    const response = await post(
      await problemInput(oldHash, oldProblems, "q03-old", "export const old = 1;\n"),
    );
    expect(response.status, await response.clone().text()).toBe(409);
    expect(await response.json()).toMatchObject({
      error: "教材が更新されています。Web の課題文から「VS Code で開く」を押してください",
    });
    expect(await db.select().from(submissions)).toEqual([]);
    expect(await db.select().from(taskProblemResults)).toEqual([]);
    expect(await db.select().from(taskProgress)).toEqual([]);
    const listed = await json<{ problems: { id: string }[]; passedProblems: number }>(
      await request(
        app(),
        env,
        `/api/tasks/problem-results?taskId=${encodeURIComponent(TASK_ID)}`,
        {
          token,
        },
      ),
    );
    expect(listed.problems.map((problem) => problem.id)).toEqual(["q01-add", "q02-sub"]);
    expect(listed.passedProblems).toBe(0);
  });

  it("行コメントと空行だけの前の版は受け、古い指紋は現行の形式で書き戻す", async () => {
    const oldHash = "d".repeat(64);
    const same = await problemBundle(oldHash, PROBLEMS);
    const starterPath = "src/q01-add.ts";
    const starter = Buffer.from(same.bundle.files[starterPath], "base64").toString("utf8");
    same.bundle.files[starterPath] = Buffer.from(
      `// note\r\n\r\n${starter.replaceAll("\n", "\r\n")}`,
    ).toString("base64");
    await db.insert(taskRevisions).values({
      taskId: TASK_ID,
      contentHash: oldHash,
      definition: JSON.stringify(same.definition),
      bundle: JSON.stringify(same.bundle),
      problemHashes: JSON.stringify(
        Object.fromEntries(PROBLEMS.map((problem) => [problem.id, "a".repeat(64)])),
      ),
    });
    const accepted = await post(await problemInput(oldHash, PROBLEMS, "q01-add", undefined, same));
    expect(accepted.status, await accepted.clone().text()).toBe(201);
    expect(await accepted.json()).toMatchObject({ passedProblems: 1 });
    expect(await db.select().from(taskProblemResults)).toMatchObject([
      { problemId: "q01-add", contentHash: oldHash },
    ]);
    const [stored] = await db
      .select()
      .from(taskRevisions)
      .where(eq(taskRevisions.contentHash, oldHash));
    const parsed = JSON.parse(stored.problemHashes ?? "null");
    expect(parsed.version).toBe(PROBLEM_HASH_VERSION);
    expect(Object.values(parsed.hashes)).not.toContain("a".repeat(64));
  });

  it("雛形のコードが違う前の版は409で結果を書かない", async () => {
    const oldHash = "e".repeat(64);
    const changed = await problemBundle(oldHash, PROBLEMS);
    changed.bundle.files["src/q01-add.ts"] = Buffer.from("export const value = 9;\n").toString(
      "base64",
    );
    await db.insert(taskRevisions).values({
      taskId: TASK_ID,
      contentHash: oldHash,
      definition: JSON.stringify(changed.definition),
      bundle: JSON.stringify(changed.bundle),
    });
    const response = await post(
      await problemInput(oldHash, PROBLEMS, "q01-add", "export const value = 1;\n", changed),
    );
    expect(response.status, await response.clone().text()).toBe(409);
    expect(await response.json()).toMatchObject({
      error: "教材が更新されています。Web の課題文から「VS Code で開く」を押してください",
    });
    expect(await db.select().from(taskProblemResults)).toEqual([]);
    expect(await db.select().from(submissions)).toEqual([]);
    expect(await db.select().from(taskProgress)).toEqual([]);
  });

  it("前の版の結果は数えず、今の版で全問を提出してから課題を合格にする", async () => {
    await db.insert(taskProblemResults).values({
      userId: "learner",
      taskId: TASK_ID,
      problemId: "q01-add",
      contentHash: "b".repeat(64),
      path: "src/q01-add.ts",
      code: "export const add = 1;\n",
      sha256: "c".repeat(64),
      attempts: 1,
      firstPassedAt: new Date("2026-11-01T00:00:00Z"),
      updatedAt: new Date("2026-11-01T00:00:00Z"),
    });

    const partial = await submitProblem("q02-sub");
    expect(partial).toEqual({
      problemId: "q02-sub",
      passedProblems: 1,
      totalProblems: 2,
      taskPassed: false,
    });
    expect(await db.select().from(submissions)).toEqual([]);
    expect(await db.select().from(taskProgress)).toEqual([]);

    const listed = await json<{
      problems: { id: string; status: string; firstPassedAt: string | null }[];
      passedProblems: number;
      taskPassed: boolean;
    }>(
      await request(
        app(),
        env,
        `/api/tasks/problem-results?taskId=${encodeURIComponent(TASK_ID)}`,
        { token },
      ),
    );
    expect(listed).toMatchObject({ passedProblems: 1, taskPassed: false });
    expect(listed.problems.find((problem) => problem.id === "q01-add")).toMatchObject({
      status: "not-submitted",
      firstPassedAt: null,
    });
    expect(listed.problems.find((problem) => problem.id === "q02-sub")).toMatchObject({
      status: "passed",
      firstPassedAt: expect.any(String),
    });
    const stage = await json<{ tasks: Record<string, unknown>[] }>(
      await request(app(), env, "/api/tasks/for-stage/stage", { token }),
    );
    expect(stage.tasks.find((task) => task.id === TASK_ID)).toMatchObject({
      problems_total: 2,
      problems_passed: 1,
    });

    expect(await submitProblem("q01-add")).toMatchObject({
      passedProblems: 2,
      taskPassed: true,
    });
    expect(await db.select().from(submissions)).toMatchObject([
      { verdict: "pass", taskContentHash: CURRENT },
    ]);
  });

  it("合格済みの課題は教材が更新されても問題の合格件数を保つ", async () => {
    await submitProblem("q01-add");
    await submitProblem("q02-sub");
    const saved = await db.select().from(taskProblemResults);
    const updatedHash = "d".repeat(64);
    const updated = await problemBundle(updatedHash, PROBLEMS);
    await db.batch([
      db.insert(taskRevisions).values({
        taskId: TASK_ID,
        contentHash: updatedHash,
        definition: JSON.stringify(updated.definition),
        bundle: JSON.stringify(updated.bundle),
      }),
      db
        .update(tasks)
        .set({
          contentHash: updatedHash,
          definition: JSON.stringify(updated.definition),
          bundle: JSON.stringify(updated.bundle),
        })
        .where(eq(tasks.id, TASK_ID)),
    ]);
    const listed = await json<{
      problems: { id: string; status: string; firstPassedAt: string | null }[];
      passedProblems: number;
      taskPassed: boolean;
    }>(
      await request(
        app(),
        env,
        `/api/tasks/problem-results?taskId=${encodeURIComponent(TASK_ID)}`,
        { token },
      ),
    );
    expect(listed).toMatchObject({ passedProblems: 2, taskPassed: true });
    expect(listed.problems).toEqual(
      PROBLEMS.map((problem) => ({
        ...problem,
        status: "passed",
        source: "tests",
        refs: [],
        firstPassedAt: saved
          .find((row) => row.problemId === problem.id)
          ?.firstPassedAt.toISOString(),
      })),
    );
    const stage = await json<{ tasks: Record<string, unknown>[] }>(
      await request(app(), env, "/api/tasks/for-stage/stage", { token }),
    );
    expect(stage.tasks.find((task) => task.id === TASK_ID)).toMatchObject({
      status: "passed",
      problems_total: 2,
      problems_passed: 2,
    });
  });

  it("問題の id を付けた相談は課題の提出として受け、問題の合格結果を作らない", async () => {
    const consult = await problemInput(CURRENT, PROBLEMS, "q01-add");
    consult.mode = "consult";
    consult.explanation = "足し算のテストが通りません";
    consult.localResult.outcome = "failed";
    consult.localResult.steps = consult.localResult.steps.map((step) =>
      step.id === "test" ? { ...step, status: "failed" } : step,
    );
    const response = await post(consult);
    expect(response.status, await response.clone().text()).toBe(201);
    expect(await response.json()).toMatchObject({
      row: { id: expect.any(String), attempt: 1 },
    });
    expect(await db.select().from(taskProblemResults)).toEqual([]);
    expect(await db.select().from(submissions)).toMatchObject([
      { submissionMode: "consult", localResult: { problemId: "q01-add" } },
    ]);
  });

  it("問題の相談は合格にできず、再提出で返信したあと全問の提出で合格にする", async () => {
    const consult = await problemInput(CURRENT, PROBLEMS, "q01-add");
    consult.mode = "consult";
    consult.explanation = "足し算のテストが通りません";
    consult.localResult.outcome = "failed";
    consult.localResult.steps = consult.localResult.steps.map((step) =>
      step.id === "test" ? { ...step, status: "failed" } : step,
    );
    const consulted = await post(consult);
    expect(consulted.status, await consulted.clone().text()).toBe(201);
    const { row } = await json<{ row: { id: string } }>(consulted);

    const rejected = await request(app(), env, `/api/submissions/${row.id}`, {
      method: "PATCH",
      token: instructorToken,
      body: JSON.stringify({ verdict: "pass" }),
    });
    expect(rejected.status, await rejected.clone().text()).toBe(409);
    expect(await rejected.json()).toMatchObject({
      error: "問題つきの課題の相談は合格にできません。返信は再提出で送ってください",
    });
    expect(await db.select().from(submissions).where(eq(submissions.id, row.id))).toMatchObject([
      {
        submissionMode: "consult",
        localResult: { problemId: "q01-add" },
        verdict: null,
      },
    ]);
    expect((await db.select().from(taskProgress))[0]?.status).not.toBe("passed");
    expect(await db.select().from(skillEvidence)).toEqual([]);

    const replied = await request(app(), env, `/api/submissions/${row.id}`, {
      method: "PATCH",
      token: instructorToken,
      body: JSON.stringify({
        verdict: "resubmit",
        reviewNotes: "足し算の結果を確認して、もう一度提出してください。",
      }),
    });
    expect(replied.status, await replied.clone().text()).toBe(200);
    expect(await db.select().from(submissions).where(eq(submissions.id, row.id))).toMatchObject([
      { verdict: "resubmit" },
    ]);

    expect(await submitProblem("q01-add")).toMatchObject({ taskPassed: false });
    expect(await submitProblem("q02-sub")).toMatchObject({
      passedProblems: PROBLEMS.length,
      taskPassed: true,
    });
    expect((await db.select().from(taskProgress))[0]?.status).toBe("passed");
    expect(
      await db.select().from(submissions).where(eq(submissions.reviewSource, "tests")),
    ).toMatchObject([{ taskId: TASK_ID, taskContentHash: CURRENT, verdict: "pass" }]);
  });

  it("相談は人に届け、課題全体の新しい提出は受け付けない", async () => {
    const consult = await problemInput(CURRENT, PROBLEMS, "q01-add");
    consult.mode = "consult";
    const consulted = await post(consult);
    expect(consulted.status, await consulted.clone().text()).toBe(201);
    expect(await consulted.json()).toHaveProperty("row");
    expect(await db.select().from(taskProblemResults)).toEqual([]);
    expect(await db.select().from(aiReviewJobs)).toEqual([]);
    const { problemId: _problemId, ...wholeTask } = plain.input;
    const rejected = await post(wholeTask);
    expect(rejected.status).toBe(410);
    expect(await db.select().from(submissions)).toMatchObject([{ submissionMode: "consult" }]);
  });
});

async function problemBundle(
  contentHash: string,
  problems: { id: string; title: string; folder?: true }[],
  gated = false,
  changedTest?: string,
  taskId = TASK_ID,
) {
  const manifest: TaskManifest = {
    schemaVersion: 1,
    id: taskId,
    title: "計算",
    kind: "basic",
    runner: "http-mock",
    problems,
    ...(gated ? { problemSteps: true } : {}),
    submit: { files: ["src/**/*.ts"] },
    protected: ["tests/**/*.test.ts"],
    checks: { lint: false, format: false },
  };
  const parsed = parseTaskManifest(manifest);
  if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
  const manifestText = JSON.stringify(parsed.manifest);
  const encoder = new TextEncoder();
  const files: Record<string, string> = {
    ".stella/task.json": Buffer.from(manifestText).toString("base64"),
    "README.md": Buffer.from("# 計算").toString("base64"),
  };
  const protectedFiles = [];
  for (const problem of problems) {
    const test = `test("${problem.id}", () => {${problem.id === changedTest ? " expect(true).toBe(true); " : ""}});\n`;
    if (!problem.folder)
      files[`src/${problem.id}.ts`] = Buffer.from("export const value = 0;\n").toString("base64");
    const bytes = encoder.encode(test);
    files[`tests/${problem.id}.test.ts`] = Buffer.from(test).toString("base64");
    protectedFiles.push({
      path: `tests/${problem.id}.test.ts`,
      sha256: await hashBytes(bytes),
      bytes: bytes.length,
    });
  }
  const bundle: TaskBundle = { manifest: parsed.manifest, contentHash, files };
  const definition = {
    runner: manifest.runner,
    submit: { explanation: true, debuggingRecord: true },
    skills: { assesses: ["calc"] },
    problems: gated ? problems.map((problem) => ({ ...problem, after: "video" })) : problems,
  };
  return { bundle, definition, manifestText, protectedFiles };
}

async function problemInput(
  contentHash: string,
  problems: { id: string; title: string }[],
  problemId: string,
  source = "export const value = 1;\n",
  bundle?: Awaited<ReturnType<typeof problemBundle>>,
): Promise<TaskSubmissionInput> {
  const built = bundle ?? (await problemBundle(contentHash, problems));
  const bytes = new TextEncoder().encode(source);
  const path = `src/${problemId}.ts`;
  const hashed = { path, sha256: await hashBytes(bytes), bytes: bytes.length };
  return {
    taskId: TASK_ID,
    contentHash,
    mode: "submit",
    problemId,
    files: [{ path, content: Buffer.from(source).toString("base64") }],
    explanation: "",
    protected: built.protectedFiles,
    localResult: {
      schemaVersion: 1,
      taskId: TASK_ID,
      runner: "http-mock",
      outcome: "passed",
      startedAt: "2026-11-06T00:00:00Z",
      durationMs: 1,
      platform: "win32",
      toolVersions: {},
      problemId,
      steps: [
        { id: "deps", label: "依存", status: "passed", durationMs: 1, summary: "ok" },
        { id: "test", label: "テスト", status: "passed", durationMs: 1, summary: "ok" },
      ],
      files: [hashed],
      protected: built.protectedFiles,
      manifestSha256: await hashBytes(new TextEncoder().encode(built.manifestText)),
    },
  };
}
