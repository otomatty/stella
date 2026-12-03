/**
 * 受講者の育成 (#38): 手元の確認の要約・支援の記録・つまずきの検知。
 * 実 SQLite (全マイグレーション) に対して route と cron を通す。
 */

import { and, eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { TaskSupportRecord } from "@stella/shared/tasks/support-record";
import { getDb } from "../db/client.js";
import {
  aiReviews,
  enrollments,
  notifications,
  profiles,
  sections,
  skills,
  stages,
  studyActivity,
  submissionReviews,
  submissions,
  taskHelpOpens,
  taskLocalRuns,
  taskProgress,
  tasks,
  tenants,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import {
  notifyStumbles,
  REVIEW_ESCALATION_STREAK,
  weekdaysBetween,
} from "../lib/stumble-alerts.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { submissionsRoute } from "./submissions.js";
import { taskSupportRoute } from "./task-support.js";
import { tasksRoute } from "./tasks.js";

const SECRET = "mentoring-test-secret";
const HASH = "a".repeat(64);
const HOUR = 3_600_000;

let database: ReturnType<typeof sqliteD1>;
let env: Env;
let db: ReturnType<typeof getDb>;
let app: ReturnType<typeof mountTestApp>["app"];

const token = (id: string) => signAccessToken(SECRET, id, `${id}@example.test`);
const get = async (path: string, as: string) => request(app, env, path, { token: await token(as) });
const post = async (path: string, body: unknown, as: string) =>
  request(app, env, path, { token: await token(as), method: "POST", body: JSON.stringify(body) });

beforeEach(async () => {
  database = sqliteD1();
  env = { DB: database.binding, AUTH_JWT_SECRET: SECRET } as Env;
  db = getDb(env);
  app = mountTestApp(env, tasksRoute, submissionsRoute, taskSupportRoute).app;
  const definition = JSON.stringify({ skills: { assesses: ["html"] } });
  await db.batch([
    db.insert(tenants).values([{ id: "ses", name: "SES" }]),
    db.insert(profiles).values([
      { id: "learner", displayName: "受講者", role: "student" },
      { id: "peer", displayName: "別の受講者", role: "student" },
      { id: "teacher", displayName: "担当講師", role: "admin" },
      { id: "teacher2", displayName: "担当のない講師", role: "admin" },
    ]),
    db.insert(stages).values([
      { id: "stage", slug: "dev-env-basics", title: "開発環境", format: 2 },
      { id: "closed", slug: "html-css-basics", title: "HTML", format: 2 },
    ]),
    db.insert(sections).values([
      { id: "unit", stageId: "stage", title: "入口" },
      { id: "unit2", stageId: "closed", title: "HTML" },
    ]),
    db.insert(tasks).values(
      ["practice", "second", "B"].map((id, order) => ({
        id,
        sectionId: "unit",
        title: id === "B" ? "確認B" : `課題${order + 1}`,
        kind: id === "B" ? "assessment-b" : "basic",
        pattern: "page",
        skills: { uses: [], assesses: ["html"] },
        estimatedMinutes: 10,
        order,
        contentHash: HASH,
        definition,
        bundle: "{}",
      })),
    ),
    db.insert(tasks).values({
      id: "hidden",
      sectionId: "unit2",
      title: "受講していない課題",
      kind: "basic",
      pattern: "page",
      skills: { uses: [], assesses: [] },
      estimatedMinutes: 10,
      order: 0,
      contentHash: HASH,
      definition,
      bundle: "{}",
    }),
    db.insert(skills).values({ id: "html", title: "HTML" }),
    db.insert(enrollments).values({
      userId: "learner",
      stageId: "stage",
      status: "active",
      enrolledAt: new Date("2026-10-01T00:00:00Z"),
    }),
  ]);
  await db.update(stages).set({ status: "published" });
});
afterEach(() => database.sqlite.close());

const runRow = async (taskId = "practice") =>
  (
    await db
      .select()
      .from(taskLocalRuns)
      .where(and(eq(taskLocalRuns.userId, "learner"), eq(taskLocalRuns.taskId, taskId)))
  )[0];

/** 合格は local-result、失敗・エラーは local-runs (拡張と同じ振り分け)。 */
const sendRun = (body: { outcome?: string } & Record<string, unknown>, as = "learner") =>
  post(
    body.outcome && body.outcome !== "passed" ? "/api/tasks/local-runs" : "/api/tasks/local-result",
    body,
    as,
  );

describe("手元の確認の要約 (POST /api/tasks/local-result・local-runs)", () => {
  const report = (outcome: string, extra: Record<string, unknown> = {}) => ({
    taskId: "practice",
    contentHash: HASH,
    outcome,
    ...extra,
  });

  it("失敗を数え、合格で連続を切る。環境のエラーは連続に数えない", async () => {
    for (let i = 0; i < 3; i++) {
      const res = await sendRun(
        report("failed", { failedSteps: ["test"], tests: { passed: 7, failed: 1 } }),
      );
      expect(res.status, await res.clone().text()).toBe(200);
    }
    let row = await runRow();
    expect(row).toMatchObject({
      failedRuns: 3,
      failureStreak: 3,
      lastOutcome: "failed",
      lastFailedSteps: ["test"],
      lastTestsFailed: 1,
    });
    const started = row?.streakStartedAt;
    expect(started).toBeInstanceOf(Date);
    // 失敗だけでは課題の進捗に触らない。
    expect(await db.select().from(taskProgress)).toEqual([]);

    await sendRun(report("error", { failedSteps: ["deps"] }));
    row = await runRow();
    expect(row).toMatchObject({ errorRuns: 1, failureStreak: 3, lastOutcome: "error" });
    expect(row?.streakStartedAt?.getTime()).toBe(started?.getTime());

    await sendRun(report("passed"));
    row = await runRow();
    expect(row).toMatchObject({ passedRuns: 1, failureStreak: 0, streakStartedAt: null });
    expect((await db.select().from(taskProgress))[0]?.status).toBe("local-passed");

    await sendRun(report("failed"));
    expect((await runRow())?.failureStreak).toBe(1);
  });

  it("失敗は合格の道に送れない (旧 API に戻したとき合格として残さないため)", async () => {
    expect((await post("/api/tasks/local-result", report("failed"), "learner")).status).toBe(400);
    expect((await post("/api/tasks/local-runs", report("passed"), "learner")).status).toBe(400);
    expect(
      (await post("/api/tasks/local-runs", { ...report("x"), outcome: undefined }, "learner"))
        .status,
    ).toBe(400);
    expect(await db.select().from(taskLocalRuns)).toEqual([]);
    expect(await db.select().from(taskProgress)).toEqual([]);
  });

  it("旧拡張の合格 (taskId と contentHash だけ) を合格として数え、要約以外は保存しない", async () => {
    const res = await post(
      "/api/tasks/local-result",
      {
        taskId: "practice",
        contentHash: HASH,
        logTail: "const secret = 'learner code';",
        files: [{ path: "secret.js", sha256: "b".repeat(64), bytes: 1 }],
      },
      "learner",
    );
    expect(res.status).toBe(200);
    expect((await runRow())?.passedRuns).toBe(1);
    const stored = JSON.stringify(database.sqlite.prepare("select * from task_local_runs").all());
    expect(stored).not.toContain("secret");
  });

  it("不正な要約は 400、受講していない課題は 404、版が古ければ 409", async () => {
    expect((await sendRun(report("crashed"))).status).toBe(400);
    expect((await sendRun(report("failed", { failedSteps: ["rm -rf /"] }))).status).toBe(400);
    expect((await sendRun(report("failed", { tests: { passed: -1 } }))).status).toBe(400);
    expect((await sendRun(report("failed"), "peer")).status).toBe(404);
    expect((await sendRun({ ...report("failed"), contentHash: "c".repeat(64) })).status).toBe(409);
    expect(await db.select().from(taskLocalRuns)).toEqual([]);
  });

  it("版が変わると連続の失敗を数え直す (回数の合計は残す)", async () => {
    await sendRun(report("failed"));
    await sendRun(report("failed"));
    const next = "d".repeat(64);
    await db.update(tasks).set({ contentHash: next }).where(eq(tasks.id, "practice"));
    await sendRun({ ...report("failed"), contentHash: next });
    expect(await runRow()).toMatchObject({ failedRuns: 3, failureStreak: 1, contentHash: next });
  });
});

async function seedSubmissions() {
  await db.insert(submissions).values([
    {
      id: "legacy-peer",
      studentId: "peer",
      stageTitle: "旧",
      assignmentTitle: "旧課題",
      code: "x",
    },
    {
      id: "legacy-learner",
      studentId: "learner",
      stageTitle: "旧",
      assignmentTitle: "旧課題",
      code: "y",
    },
    {
      id: "task-learner",
      studentId: "learner",
      taskId: "practice",
      taskContentHash: HASH,
      taskKind: "basic",
      submissionMode: "submit",
      stageTitle: "開発環境",
      assignmentTitle: "課題1",
      code: "",
    },
  ]);
}

describe("staff は受講者全員の提出と進捗を見る", () => {
  it("添削キューは講師が違っても同じ提出を返す", async () => {
    await seedSubmissions();
    const ids = async (as: string) =>
      (await json<{ rows: { id: string }[] }>(await get("/api/submissions", as))).rows
        .map((r) => r.id)
        .sort();
    const expected = ["legacy-learner", "legacy-peer", "task-learner"];
    expect(await ids("teacher")).toEqual(expected);
    expect(await ids("teacher2")).toEqual(expected);
    expect((await get("/api/submissions", "learner")).status).toBe(403);
  });
});

describe("支援の記録 (GET /api/task-support)", () => {
  async function seedSupport() {
    const at = (iso: string) => new Date(iso);
    await db.insert(submissions).values([
      {
        id: "consult",
        studentId: "learner",
        taskId: "practice",
        taskContentHash: HASH,
        taskKind: "basic",
        submissionMode: "consult",
        supportLog: [
          { kind: "hint", at: "2026-10-05T01:00:00.000Z" },
          { kind: "instructor", at: "2026-10-05T02:00:00.000Z", detail: "講師への相談" },
          { kind: "instructor", at: "2026-10-05T02:00:00.000Z", detail: "管理者への相談" },
        ],
        stageTitle: "開発環境",
        assignmentTitle: "課題1",
        code: "",
        attempt: 1,
        submittedAt: at("2026-10-05T02:00:00Z"),
      },
      {
        id: "submit",
        studentId: "learner",
        taskId: "practice",
        taskContentHash: HASH,
        taskKind: "basic",
        submissionMode: "submit",
        supportLog: [{ kind: "hint", at: "2026-10-05T01:00:00.000Z" }],
        stageTitle: "開発環境",
        assignmentTitle: "課題1",
        code: "",
        attempt: 2,
        submittedAt: at("2026-10-06T02:00:00Z"),
      },
    ]);
    await db.insert(submissionReviews).values({
      submissionId: "consult",
      source: "human",
      reviewerId: "teacher",
      verdict: "resubmit",
      notes: "受講者には見せない講師のメモ",
    });
    await db.insert(taskHelpOpens).values({
      userId: "learner",
      taskId: "practice",
      item: "solution",
      contentHash: HASH,
      privateHash: "private",
      openedAt: at("2026-10-05T03:00:00Z"),
    });
    await sendRun({
      taskId: "practice",
      contentHash: HASH,
      outcome: "failed",
      failedSteps: ["lint"],
      tests: { passed: 3, failed: 1 },
    });
  }

  it("受講者に相談・レビュー・手元の確認を課題ごとに返す", async () => {
    await seedSupport();
    const res = await get("/api/task-support?stageId=stage", "learner");
    expect(res.status, await res.clone().text()).toBe(200);
    const { tasks: records } = await json<{ tasks: TaskSupportRecord[] }>(res);
    expect(records.map((r) => r.taskId)).toEqual(["practice", "second", "B"]);
    const [practice] = records;
    // 旧版の申告・開封を除き、相談とレビューを残す。
    expect(practice?.counts).toEqual({ consult: 1, "human-review": 1 });
    expect(practice?.events).toContainEqual(expect.objectContaining({ kind: "consult" }));
    expect(practice?.localRuns).toMatchObject({
      failed: 1,
      failureStreak: 1,
      lastFailedSteps: ["lint"],
      lastTests: { passed: 3, failed: 1 },
    });
    expect(practice?.level).toBeNull();
    expect(JSON.stringify(records)).not.toContain("受講者には見せない");
    expect(records[1]).toMatchObject({ counts: {}, events: [], localRuns: null });
  });

  it("受講者は他人の記録と受講していないステージを見られない。講師は受講者の記録を読める", async () => {
    await seedSupport();
    expect((await get("/api/task-support?userId=learner", "peer")).status).toBe(403);
    expect((await get("/api/task-support?stageId=closed", "learner")).status).toBe(404);
    const teacher = await get("/api/task-support?userId=learner", "teacher");
    expect(teacher.status).toBe(200);
    const { tasks: records } = await json<{ tasks: TaskSupportRecord[] }>(teacher);
    // ステージを指定しなければ、記録のある課題だけ。
    expect(records.map((r) => r.taskId)).toEqual(["practice"]);
    expect((await get("/api/task-support?userId=learner", "teacher2")).status).toBe(200);
  });

  it("ステージを省略しても、本人には今読めるステージの課題だけを返す", async () => {
    await seedSupport();
    const mine = async () =>
      (await json<{ tasks: TaskSupportRecord[] }>(await get("/api/task-support", "learner"))).tasks;
    expect((await mine()).map((r) => r.taskId)).toEqual(["practice"]);
    // 受講が期限切れになった・ステージが非公開になったら、課題名ごと出さない。
    await db
      .update(enrollments)
      .set({ status: "expired" })
      .where(eq(enrollments.userId, "learner"));
    expect(await mine()).toEqual([]);
    await db
      .update(enrollments)
      .set({ status: "completed" })
      .where(eq(enrollments.userId, "learner"));
    expect((await mine()).map((r) => r.taskId)).toEqual(["practice"]);
    await db.update(stages).set({ status: "draft" }).where(eq(stages.id, "stage"));
    expect(await mine()).toEqual([]);
    // 講師は受講者の支援記録を見る。
    const teacher = await json<{ tasks: TaskSupportRecord[] }>(
      await get("/api/task-support?userId=learner", "teacher"),
    );
    expect(teacher.tasks.map((r) => r.taskId)).toEqual(["practice"]);
  });
});

describe("つまずきの検知 (cron)", () => {
  const now = new Date("2026-10-14T03:00:00Z"); // 水曜 12:00 (日本時間)
  const allStumbles = () =>
    db
      .select()
      .from(notifications)
      .where(eq(notifications.type, "learner_stumble"))
      .orderBy(notifications.id);
  // 検知そのもののテストは、宛先のうち 1 人分で件数を見る。
  const stumbles = async () => (await allStumbles()).filter((n) => n.userId === "teacher");
  const keepActive = (date = "2026-10-13") =>
    db.insert(studyActivity).values({ userId: "learner", date, watchedSec: 60 });
  async function streak(taskId: string, count: number, startedAt: Date) {
    await db.insert(taskLocalRuns).values({
      userId: "learner",
      taskId,
      contentHash: HASH,
      failedRuns: count,
      failureStreak: count,
      streakStartedAt: startedAt,
      lastOutcome: "failed",
      firstRunAt: startedAt,
      lastRunAt: new Date(now.getTime() - 60_000),
    });
  }

  it("平日の数え方は週末を飛ばす", () => {
    expect(weekdaysBetween("2026-10-08", "2026-10-14")).toBe(3); // 金・月・火
    expect(weekdaysBetween("2026-10-08", "2026-10-13")).toBe(2);
    expect(weekdaysBetween("2026-10-13", "2026-10-14")).toBe(0);
  });

  it("有効な staff 全員に 1 通ずつ届き、再実行しても増えない", async () => {
    await keepActive();
    await streak("practice", 5, new Date(now.getTime() - 2 * HOUR));
    await notifyStumbles(db, now);
    await notifyStumbles(db, now);
    const sent = await allStumbles();
    expect(sent.map((n) => n.userId).sort()).toEqual(["teacher", "teacher2"]);
    expect(sent.every((n) => n.payload.signal === "local-failures")).toBe(true);
    expect(new Set(sent.map((n) => n.id)).size).toBe(sent.length);
  });

  it("同じ課題で 1 時間以上失敗が続くと staff に 1 度だけ知らせ、1 日 1 通にまとめる", async () => {
    await keepActive();
    await streak("practice", 5, new Date(now.getTime() - 2 * HOUR));
    await streak("second", 6, new Date(now.getTime() - 30 * 60_000)); // まだ試行錯誤の途中
    await notifyStumbles(db, now);
    await notifyStumbles(db, now);
    let sent = await stumbles();
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({ userId: "teacher" });
    expect(sent[0]?.payload).toMatchObject({ signal: "local-failures", task_ids: ["practice"] });
    expect((await runRow("practice"))?.streakAlertedAt).toEqual(now);

    // 同じ日に別の課題の連続が条件を満たしても、翌日に回す。
    const later = new Date(now.getTime() + 2 * HOUR);
    await notifyStumbles(db, later);
    expect(await stumbles()).toHaveLength(1);
    expect((await runRow("second"))?.streakAlertedAt).toBeNull();
    const nextDay = new Date(now.getTime() + 24 * HOUR);
    await notifyStumbles(db, nextDay);
    sent = await stumbles();
    expect(sent).toHaveLength(2);
    expect(sent.map((n) => n.payload.task_ids)).toContainEqual(["second"]);
  });

  it("合格して連続が切れたら、知らせた印も消える", async () => {
    await keepActive();
    await streak("practice", 5, new Date(now.getTime() - 2 * HOUR));
    await notifyStumbles(db, now);
    await post(
      "/api/tasks/local-result",
      { taskId: "practice", contentHash: HASH, outcome: "passed" },
      "learner",
    );
    expect(await runRow("practice")).toMatchObject({ failureStreak: 0, streakAlertedAt: null });
  });

  it("平日 3 日学習の記録がなければ、止まった期間ごとに 1 度だけ知らせる", async () => {
    await keepActive("2026-10-08");
    await notifyStumbles(db, new Date("2026-10-13T03:00:00Z")); // 金・月だけ
    expect(await stumbles()).toEqual([]);
    await notifyStumbles(db, now);
    await notifyStumbles(db, new Date(now.getTime() + 24 * HOUR));
    const sent = await stumbles();
    expect(sent).toHaveLength(1);
    expect(sent[0]?.payload).toMatchObject({ signal: "idle", last_active: "2026-10-08" });
  });

  const bAttempt = (id: string, attempt: number, verdict: "pass" | "resubmit" | "fail") =>
    db.insert(submissions).values({
      id,
      studentId: "learner",
      taskId: "B",
      taskContentHash: HASH,
      taskKind: "assessment-b",
      submissionMode: "submit",
      stageTitle: "開発環境",
      assignmentTitle: "確認B",
      code: "",
      attempt,
      verdict,
      status: verdict === "pass" ? "passed" : verdict === "fail" ? "failed" : "resubmit",
      submittedAt: new Date(now.getTime() - (5 - attempt) * HOUR),
      reviewedAt: new Date(now.getTime() - (4 - attempt) * HOUR),
    });

  it("確認Bの再提出・不合格を 1 度だけ知らせる", async () => {
    await keepActive();
    await bAttempt("b-fail", 1, "resubmit");
    await notifyStumbles(db, now);
    await notifyStumbles(db, now);
    const sent = await stumbles();
    expect(sent.map((n) => n.payload)).toMatchObject([
      { signal: "assessment-b", submission_id: "b-fail" },
    ]);
  });

  it("落ちた後の試行で合格していれば知らせない", async () => {
    await keepActive();
    await bAttempt("b-fail", 1, "fail");
    await bAttempt("b-pass", 2, "pass");
    await db
      .insert(taskProgress)
      .values({ userId: "learner", taskId: "B", contentHash: HASH, status: "passed" });
    await notifyStumbles(db, now);
    expect(await stumbles()).toEqual([]);
  });

  it("後の合格が再提出に訂正されていれば、前の不合格も知らせる", async () => {
    await keepActive();
    await bAttempt("b-fail", 1, "fail");
    await bAttempt("b-corrected", 2, "resubmit");
    await notifyStumbles(db, now);
    expect((await stumbles()).map((n) => n.payload.submission_id).sort()).toEqual([
      "b-corrected",
      "b-fail",
    ]);
  });

  it("合格した後の試行で落ちたら知らせる (課題の進捗が合格のままでも見落とさない)", async () => {
    await keepActive();
    await bAttempt("b-pass", 1, "pass");
    await bAttempt("b-regress", 2, "resubmit");
    // 合格がある限り、課題の進捗は合格のまま残る (reviewTaskSubmission と同じ)。
    await db
      .insert(taskProgress)
      .values({ userId: "learner", taskId: "B", contentHash: HASH, status: "passed" });
    await notifyStumbles(db, now);
    expect((await stumbles()).map((n) => n.payload)).toMatchObject([
      { signal: "assessment-b", submission_id: "b-regress" },
    ]);
  });

  describe("人に回る提出が続く", () => {
    let order = 0;
    beforeEach(() => {
      order = 0;
    });
    /** 新形式の提出 1 件と、その提出に当てた AI の一次レビュー。古いものから順に足す。 */
    async function judged(
      outcome: "confirmed" | "escalated",
      reasons: string[] = ["rubric-unmet"],
      opts: {
        mode?: "submit" | "consult";
        at?: Date;
        appliedAt?: Date;
        proposedVerdict?: "pass" | "resubmit";
      } = {},
    ) {
      const id = `judged-${++order}`;
      const at = opts.at ?? new Date(now.getTime() - (20 - order) * HOUR);
      await db.insert(submissions).values({
        id,
        studentId: "learner",
        taskId: "practice",
        taskContentHash: HASH,
        taskKind: "basic",
        submissionMode: opts.mode ?? "submit",
        stageTitle: "開発環境",
        assignmentTitle: `課題${order}`,
        code: "",
        submittedAt: at,
        aiReviewStatus: outcome,
      });
      await db.insert(aiReviews).values({
        submissionId: id,
        taskId: "practice",
        taskContentHash: HASH,
        taskKind: "basic",
        outcome,
        routeReasons: reasons as never,
        proposedVerdict: opts.proposedVerdict ?? null,
        promptVersion: "test",
        thresholdVersion: "test",
        disposition: "applied",
        appliedAt: opts.appliedAt ?? new Date(at.getTime() + 60_000),
        createdAt: at,
      });
      return id;
    }
    /** AI の判定待ちの提出 (新形式・相談でない)。判定はまだ当たっていない。 */
    async function pending() {
      const id = `judged-${++order}`;
      const at = new Date(now.getTime() - (20 - order) * HOUR);
      await db.insert(submissions).values({
        id,
        studentId: "learner",
        taskId: "practice",
        taskContentHash: HASH,
        taskKind: "basic",
        submissionMode: "submit",
        stageTitle: "開発環境",
        assignmentTitle: `課題${order}`,
        code: "",
        submittedAt: at,
        aiReviewStatus: "queued",
      });
      return id;
    }
    /** 判定待ちの提出に、あとから AI の判定が当たった。 */
    async function resolve(id: string, outcome: "confirmed" | "escalated") {
      await db.update(submissions).set({ aiReviewStatus: outcome }).where(eq(submissions.id, id));
      await db.insert(aiReviews).values({
        submissionId: id,
        taskId: "practice",
        taskContentHash: HASH,
        taskKind: "basic",
        outcome,
        routeReasons: outcome === "escalated" ? ["rubric-unmet"] : [],
        promptVersion: "test",
        thresholdVersion: "test",
        disposition: "applied",
        appliedAt: new Date(now.getTime() - 60_000),
        createdAt: new Date(now.getTime() - 60_000),
      });
    }
    const escalationAlerts = async () =>
      (await stumbles()).filter((n) => n.payload.signal === "review-escalations");

    it(`AI が続けて ${REVIEW_ESCALATION_STREAK} 件人に回したら、続きごとに 1 度だけ知らせる`, async () => {
      await keepActive();
      await judged("confirmed");
      const first = await judged("escalated", ["rubric-unmet"]);
      await judged("escalated", ["low-confidence"]);
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toEqual([]);
      const third = await judged("escalated", ["machine-check", "ai-unavailable"]);
      await notifyStumbles(db, now);
      await notifyStumbles(db, now);
      let sent = await escalationAlerts();
      expect(sent).toHaveLength(1);
      expect(sent[0]).toMatchObject({ userId: "teacher" });
      expect(sent[0]?.payload).toMatchObject({
        learner_id: "learner",
        submission_ids: [first, "judged-3", third],
        task_ids: ["practice"],
      });
      expect(sent[0]?.body).toContain("必須項目に「満たさない」がある");
      // 続きが伸びても知らせ直さない。
      await judged("escalated");
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toHaveLength(1);
      // AI で合格して切れたあとの新しい続きは、改めて知らせる。
      await judged("confirmed");
      for (let i = 0; i < REVIEW_ESCALATION_STREAK; i++) await judged("escalated");
      await notifyStumbles(db, now);
      sent = await escalationAlerts();
      expect(sent).toHaveLength(2);
    });

    it("AI の再提出だけでも検知し、合格までは同じ続きとして扱う", async () => {
      await keepActive();
      const resubmit = () => judged("confirmed", [], { proposedVerdict: "resubmit" });
      const first = await resubmit();
      const second = await resubmit();
      const third = await resubmit();
      await notifyStumbles(db, now);
      expect((await escalationAlerts()).map((n) => n.payload.submission_ids)).toEqual([
        [first, second, third],
      ]);

      await resubmit();
      await judged("escalated");
      await judged("escalated");
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toHaveLength(1);

      await judged("confirmed", [], { proposedVerdict: "pass" });
      const next = await resubmit();
      const escalated = await judged("escalated");
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toHaveLength(1);
      const latest = await resubmit();
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            payload: expect.objectContaining({ submission_ids: [next, escalated, latest] }),
          }),
        ]),
      );
      expect(await escalationAlerts()).toHaveLength(2);
    });

    it("AI の再提出が 2 回続いて人に回った 3 件目も、同じ続きとして知らせる", async () => {
      await keepActive();
      const first = await judged("confirmed", [], { proposedVerdict: "resubmit" });
      const second = await judged("confirmed", [], { proposedVerdict: "resubmit" });
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toEqual([]);

      const third = await judged("escalated", ["rubric-unmet", "ai-resubmit-repeated"], {
        proposedVerdict: "resubmit",
      });
      await notifyStumbles(db, now);
      expect((await escalationAlerts()).map((n) => n.payload.submission_ids)).toEqual([
        [first, second, third],
      ]);
    });

    it("AI や教材の都合だけで回った提出と、講師への相談は数えない", async () => {
      await keepActive();
      await judged("escalated");
      await judged("escalated", ["ai-unavailable"]);
      await judged("escalated", ["no-rubric", "solution-leak", "misplaced-finding"]);
      await judged("escalated", ["consult"], { mode: "consult" });
      await judged("escalated", ["low-confidence"]);
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toEqual([]);
      await judged("escalated", ["rubric-undetermined"]);
      await notifyStumbles(db, now);
      expect((await escalationAlerts())[0]?.payload.submission_ids).toEqual([
        "judged-1",
        "judged-5",
        "judged-6",
      ]);
    });

    const daysAgo = (n: number) => new Date(now.getTime() - n * 24 * HOUR);

    it("前の提出の判定が遅れて当たり、続きがそろったときも知らせる (1 度だけ)", async () => {
      await keepActive();
      await judged("escalated", ["rubric-unmet"], { at: daysAgo(6), appliedAt: daysAgo(6) });
      // 2 件目の判定はやり直しで遅れ、3 件目より後に当たった。
      await judged("escalated", ["rubric-unmet"], { at: daysAgo(5), appliedAt: daysAgo(0.1) });
      await judged("escalated", ["rubric-unmet"], { at: daysAgo(4), appliedAt: daysAgo(4) });
      await notifyStumbles(db, now);
      await notifyStumbles(db, now);
      const sent = await escalationAlerts();
      expect(sent.map((n) => n.payload.submission_ids)).toEqual([
        ["judged-1", "judged-2", "judged-3"],
      ]);
    });

    it("30 日を超えて続く続きに足しても知らせ直さず、AI の合格で切れたあとの新しい続きは知らせる", async () => {
      await keepActive();
      // 40 日前に AI で合格し、35 日前から人に回る提出が続いている。
      await judged("confirmed", [], { at: daysAgo(40), appliedAt: daysAgo(40) });
      for (const d of [35, 34, 33])
        await judged("escalated", ["rubric-unmet"], { at: daysAgo(d), appliedAt: daysAgo(d) });
      await notifyStumbles(db, daysAgo(32.9));
      expect(await escalationAlerts()).toHaveLength(1);
      // 続きの最初の提出が 30 日の期間から落ちても、同じ続きなので知らせ直さない。
      for (const d of [3, 2, 1])
        await judged("escalated", ["rubric-unmet"], { at: daysAgo(d), appliedAt: daysAgo(d) });
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toHaveLength(1);
      // AI で合格して切れたあとの新しい続きは、改めて知らせる。
      await judged("confirmed", [], { at: daysAgo(0.9), appliedAt: daysAgo(0.9) });
      for (const d of [0.8, 0.7, 0.6])
        await judged("escalated", ["rubric-unmet"], { at: daysAgo(d), appliedAt: daysAgo(d) });
      await notifyStumbles(db, now);
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toHaveLength(2);
    });

    it("続きは提出の日時で 30 日さかのぼる (判定が遅れて当たった古い提出は数えない)", async () => {
      await keepActive();
      // 35 日前の提出の判定が、29 日前に当たった。
      await judged("escalated", ["rubric-unmet"], { at: daysAgo(35), appliedAt: daysAgo(29) });
      await judged("escalated", ["rubric-unmet"], { at: daysAgo(2) });
      await judged("escalated", ["rubric-unmet"], { at: daysAgo(1) });
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toEqual([]);
    });

    it("間に AI の判定待ちの提出があれば、そこで止めて判定が当たるのを待つ (人に回れば知らせる)", async () => {
      await keepActive();
      await judged("escalated");
      await judged("escalated");
      const waiting = await pending();
      await judged("escalated");
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toEqual([]);
      await resolve(waiting, "escalated");
      await notifyStumbles(db, now);
      expect((await escalationAlerts()).map((n) => n.payload.submission_ids)).toEqual([
        ["judged-1", "judged-2", waiting, "judged-4"],
      ]);
    });

    it("判定待ちの提出が AI の合格になれば、続きは無かったことになる", async () => {
      await keepActive();
      await judged("escalated");
      await judged("escalated");
      const waiting = await pending();
      await judged("escalated");
      await resolve(waiting, "confirmed");
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toEqual([]);
    });

    it("AI で合格した提出を挟めば続きは切れ、古い続きは知らせない", async () => {
      await keepActive();
      await judged("escalated");
      await judged("escalated");
      await judged("confirmed");
      await judged("escalated");
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toEqual([]);

      await db.delete(aiReviews);
      await db.delete(submissions);
      const old = new Date(now.getTime() - 5 * 24 * HOUR);
      for (let i = 0; i < REVIEW_ESCALATION_STREAK; i++)
        await judged("escalated", ["rubric-unmet"], { at: new Date(old.getTime() + i * HOUR) });
      await notifyStumbles(db, now);
      expect(await escalationAlerts()).toEqual([]);
    });
  });

  it("無効な受講者と、無効な staff には知らせない", async () => {
    await keepActive("2026-10-01");
    await db.update(profiles).set({ disabled: true }).where(eq(profiles.id, "learner"));
    await notifyStumbles(db, now);
    expect(await allStumbles()).toEqual([]);

    await db.update(profiles).set({ disabled: false }).where(eq(profiles.id, "learner"));
    await db.update(profiles).set({ disabled: true }).where(eq(profiles.role, "admin"));
    await notifyStumbles(db, now);
    expect(await allStumbles()).toEqual([]);
  });
});
