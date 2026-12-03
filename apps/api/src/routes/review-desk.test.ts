import { submissionFixture } from "@stella/shared/testing/task-submission";
import type { AiReviewOutput } from "@stella/shared/review/ai-review";
import type {
  AiPassedRow,
  ReviewCommentTemplate,
  ReviewMetrics,
  SubmissionCheckRecord,
  TaskBoard,
} from "@stella/shared/review/review-desk";
import { and, eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getDb } from "../db/client.js";
import {
  aiReviewOverrides,
  aiReviews,
  certificates,
  codingRules,
  discoveryRequests,
  enrollments,
  lessonProgress,
  lessons,
  notifications,
  profiles,
  sections,
  skillEvidence,
  skills,
  stages,
  submissionChecks,
  submissionReviews,
  submissions,
  taskPrivate,
  taskProgress,
  taskRevisions,
  tasks,
  tenants,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { autoCompleteStagesIfMet } from "../lib/stage-auto-complete.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { reviewDeskRoute } from "./review-desk.js";
import { submissionsRoute } from "./submissions.js";

const SOLUTION = "<!doctype html><html><body><h1>はじめてのページ</h1></body></html>\n";

function aiOutput(over: Partial<AiReviewOutput> = {}): AiReviewOutput {
  const evidence = [{ file: "index.html", startLine: 1, endLine: 1 }];
  return {
    rubric: [
      { id: "CR-SCOPE-01", result: "met", evidence, note: "余分な要素がありません" },
      { id: "heading", result: "met", evidence, note: "見出しがあります" },
    ],
    confidence: "high",
    findings: [],
    testFitting: { suspected: false, evidence: [], note: "" },
    learnerReply: { message: "提出を確認しました。", goodPoints: [], nextSteps: [] },
    ...over,
  };
}
describe("講師のレビュー画面 (#34、実 SQLite)", () => {
  let database: ReturnType<typeof sqliteD1>;
  let env: Env;
  let db: ReturnType<typeof getDb>;
  let fixture: Awaited<ReturnType<typeof submissionFixture>>;
  const tokens: Record<string, string> = {};
  let objects: Map<string, Uint8Array>;
  let historicalOutput: AiReviewOutput;

  beforeEach(async () => {
    database = sqliteD1();
    objects = new Map();
    historicalOutput = aiOutput();
    env = {
      DB: database.binding,
      AUTH_JWT_SECRET: "test-secret",
      ANTHROPIC_API_KEY: "test-key",
      SUBMISSIONS_BUCKET: {
        put: vi.fn(async (key: string, data: Uint8Array) => {
          objects.set(key, data);
        }),
        get: vi.fn(async (key: string) => {
          const data = objects.get(key);
          return data ? { arrayBuffer: async () => data.buffer } : null;
        }),
        delete: vi.fn(async () => undefined),
      },
    } as unknown as Env;
    db = getDb(env);
    fixture = await submissionFixture();
    const definition = JSON.stringify({
      kind: "basic",
      submit: { explanation: true, debuggingRecord: false },
      skills: { assesses: ["html"] },
      review: {
        rules: [{ id: "CR-SCOPE-01", required: true }],
        rubric: [{ id: "heading", criterion: "見出しが内容を表している", required: true }],
        escalateWhen: [],
      },
    });
    await db.batch([
      db.insert(tenants).values([{ id: "ses", name: "テスト" }]),
      db.insert(profiles).values([
        { id: "learner", displayName: "受講者A", role: "student" },
        { id: "learner2", displayName: "受講者B", role: "student" },
        { id: "teacher", displayName: "講師", role: "admin" },
        { id: "boss", displayName: "管理者", role: "admin" },
      ]),
      db.insert(stages).values({
        id: "stage",
        slug: "dev-env-basics",
        title: "開発環境",
        format: 2,
        status: "published",
      }),
      db.insert(sections).values({ id: "unit", stageId: "stage", title: "入口" }),
      db.insert(lessons).values({ id: "reading", sectionId: "unit", title: "読む", type: "text" }),
      db.insert(enrollments).values([
        { userId: "learner", stageId: "stage", status: "active" },
        { userId: "learner2", stageId: "stage", status: "active" },
      ]),
      db.insert(skills).values({ id: "html", title: "HTML" }),
      db.insert(codingRules).values({
        id: "CR-SCOPE-01",
        scope: "common",
        position: 0,
        title: "求められていない処理を残さない",
        statement: "課題で求めていない処理・要素を残していない。",
        appliesTo: "すべて",
        introducedIn: "dev-env-basics",
        contentHash: "f".repeat(64),
      }),
      db.insert(tasks).values({
        id: fixture.input.taskId,
        sectionId: "unit",
        title: "ページを作る",
        kind: "basic",
        pattern: "html-page",
        skills: { uses: [], assesses: ["html"] },
        estimatedMinutes: 10,
        order: 0,
        contentHash: fixture.bundle.contentHash,
        definition,
        bundle: JSON.stringify(fixture.bundle),
      }),
      db.insert(taskRevisions).values({
        taskId: fixture.input.taskId,
        contentHash: fixture.bundle.contentHash,
        definition,
        bundle: JSON.stringify(fixture.bundle),
      }),
      db.insert(taskPrivate).values({
        taskId: fixture.input.taskId,
        files: JSON.stringify({
          "solution/index.html": Buffer.from(SOLUTION).toString("base64"),
        }),
      }),
    ]);
    for (const id of ["learner", "learner2", "teacher", "boss"])
      tokens[id] = await signAccessToken("test-secret", id, `${id}@example.com`);
  });
  afterEach(() => database.sqlite.close());

  const app = () => mountTestApp(env, submissionsRoute, reviewDeskRoute).app;
  const call = (path: string, as: string, init: RequestInit = {}) =>
    request(app(), env, path, { ...init, token: tokens[as] });
  const post = (path: string, as: string, body: unknown) =>
    call(path, as, { method: "POST", body: JSON.stringify(body) });

  async function submit(as = "learner", mode: "submit" | "consult" = "submit") {
    const attempt =
      (await db.select().from(submissions).where(eq(submissions.studentId, as))).length + 1;
    const [row] = await db
      .insert(submissions)
      .values({
        studentId: as,
        taskId: fixture.input.taskId,
        taskContentHash: fixture.bundle.contentHash,
        taskKind: "basic",
        stageTitle: "開発環境",
        assignmentTitle: "ページを作る",
        assessedSkills: ["html"],
        code: "",
        attempt,
        submissionMode: mode,
        aiReviewStatus: mode === "submit" ? "queued" : "escalated",
      })
      .returning({ id: submissions.id });
    return row.id;
  }

  async function runAi() {
    const rows = (await db.select().from(submissions)).filter(
      (row) =>
        row.verdict === null &&
        row.taskId &&
        (row.aiReviewStatus === "queued" || row.submissionMode === "consult"),
    );
    const results = [];
    for (const previous of rows) {
      const existing = await db
        .select()
        .from(aiReviews)
        .where(eq(aiReviews.submissionId, previous.id));
      if (existing.length) continue;
      const now = new Date();
      const resubmit = historicalOutput.rubric.some(({ result }) => result === "unmet");
      const proposedVerdict = resubmit ? "resubmit" : "pass";
      const consult = previous.submissionMode === "consult";
      const low = historicalOutput.confidence === "low";
      const escalated = consult || low;
      await db.insert(aiReviews).values({
        submissionId: previous.id,
        taskId: fixture.input.taskId,
        taskContentHash: fixture.bundle.contentHash,
        taskKind: "basic",
        outcome: escalated ? "escalated" : "confirmed",
        confidence: historicalOutput.confidence,
        proposedVerdict,
        routeReasons: consult
          ? ["consult"]
          : low
            ? ["low-confidence"]
            : resubmit
              ? ["rubric-unmet"]
              : [],
        rubricResults: historicalOutput.rubric.map((item) => ({
          ...item,
          criterion:
            item.id === "heading"
              ? "見出しが内容を表している"
              : "課題で求めていない処理・要素を残していない。",
          required: true,
          rule: item.id !== "heading",
        })),
        disposition: "applied",
        appliedAt: now,
        promptVersion: "historic",
        thresholdVersion: "historic",
      });
      await db
        .update(submissions)
        .set(
          escalated
            ? { aiReviewStatus: "escalated" }
            : {
                aiReviewStatus: "confirmed",
                verdict: proposedVerdict,
                reviewSource: "ai",
                status: resubmit ? "resubmit" : "passed",
                reviewedAt: now,
              },
        )
        .where(eq(submissions.id, previous.id));
      if (!escalated && !resubmit && previous.studentId) {
        await db.batch([
          db
            .insert(taskProgress)
            .values({
              userId: previous.studentId,
              taskId: fixture.input.taskId,
              contentHash: fixture.bundle.contentHash,
              status: "ai-passed",
              passedAt: now,
              updatedAt: now,
            })
            .onConflictDoNothing(),
          db.insert(submissionReviews).values({
            submissionId: previous.id,
            source: "ai",
            verdict: "pass",
            notes: "",
            createdAt: now,
          }),
          db.insert(skillEvidence).values({
            userId: previous.studentId,
            skillId: "html",
            level: "independent",
            submissionId: previous.id,
            assisted: false,
          }),
        ]);
        await autoCompleteStagesIfMet(db, {
          actor: { id: previous.studentId, role: "system", name: "AI" },
          userId: previous.studentId,
          stageIds: ["stage"],
        });
      }
      results.push("applied");
    }
    return results;
  }

  async function aiPassed(as = "learner", confidence: "high" | "medium" = "high") {
    historicalOutput = aiOutput({ confidence });
    const id = await submit(as);
    expect(await runAi()).toEqual(["applied"]);
    return id;
  }
  const check = (id: string, action: string, comment?: string, as = "teacher") =>
    post(`/api/submissions/${id}/checks`, as, { action, ...(comment ? { comment } : {}) });
  const row = async (id: string) =>
    (await db.select().from(submissions).where(eq(submissions.id, id)))[0];
  const detail = async (id: string, as: string) =>
    (await json<{ row: Record<string, unknown> }>(await call(`/api/submissions/${id}`, as))).row;

  describe("人に回した提出のキュー", () => {
    it("一覧に人に回した理由・確信度・判定案・ステージとパターンを載せる", async () => {
      historicalOutput = aiOutput({ confidence: "low" });
      const escalated = await submit();
      await runAi();
      // AI の下書きがまだ無い相談は、提出の時点で分かる理由 (相談) で分ける。
      const consulted = await submit("learner2", "consult");
      const response = await call("/api/submissions", "teacher");
      expect(response.status).toBe(200);
      const rows = (await json<{ rows: Record<string, unknown>[] }>(response)).rows;
      expect(rows.find((r) => r.id === escalated)).toMatchObject({
        ai_review_status: "escalated",
        route_reasons: ["low-confidence"],
        ai_confidence: "low",
        ai_proposed_verdict: "pass",
        stage_id: "stage",
        task_pattern: "html-page",
      });
      expect(rows.find((r) => r.id === consulted)).toMatchObject({
        route_reasons: ["consult"],
        ai_confidence: null,
      });
      expect(rows.every((r) => !("assignee_id" in r) && !("assignee_name" in r))).toBe(true);
      // 管理者もキューを読める (画面の入口と同じロール)。
      expect((await call("/api/submissions", "boss")).status).toBe(200);
    });

    it("「まだ確定していない」ときだけの確定は 1 回で、2 回目は 409 にし、判定案と違えば記録する", async () => {
      historicalOutput = aiOutput({ confidence: "low" });
      const id = await submit();
      await runAi();
      const decide = (verdict: string) =>
        call(`/api/submissions/${id}`, "teacher", {
          method: "PATCH",
          body: JSON.stringify({
            verdict,
            reviewNotes: "見出しを直してください",
            expectUndecided: true,
          }),
        });
      const first = await decide("resubmit");
      expect(first.status, await first.clone().text()).toBe(200);
      const second = await decide("pass");
      expect(second.status).toBe(409);
      expect((await row(id))?.verdict).toBe("resubmit");
      // AI の判定案 (合格) と人の判定 (再提出) が食い違ったので、覆した記録を残す。
      expect(await db.select().from(aiReviewOverrides)).toEqual([
        expect.objectContaining({
          submissionId: id,
          source: "final-review",
          aiVerdict: "pass",
          humanVerdict: "resubmit",
          reviewerId: "teacher",
          note: "見出しを直してください",
        }),
      ]);
    });

    it("判定案どおりに確定したら、覆した記録は残さない", async () => {
      historicalOutput = aiOutput({ confidence: "low" });
      const id = await submit();
      await runAi();
      const response = await call(`/api/submissions/${id}`, "teacher", {
        method: "PATCH",
        body: JSON.stringify({ verdict: "pass", expectUndecided: true }),
      });
      expect(response.status).toBe(200);
      expect(await db.select().from(aiReviewOverrides)).toHaveLength(0);
    });
  });

  describe("AI が判定した提出の事後確認", () => {
    it("AI の再提出は専用の絞り込みに出し、確認・コメント・合格への変更を記録する", async () => {
      await db
        .insert(lessonProgress)
        .values({ userId: "learner", lessonId: "reading", completed: true });
      const output = aiOutput();
      historicalOutput = {
        ...output,
        rubric: output.rubric.map((item) =>
          item.id === "heading" ? { ...item, result: "unmet" } : item,
        ),
      };
      const id = await submit();
      expect(await runAi()).toEqual(["applied"]);
      expect(await row(id)).toMatchObject({
        verdict: "resubmit",
        reviewSource: "ai",
        aiReviewStatus: "confirmed",
      });
      const pass = await aiPassed("learner2", "medium");
      await db
        .update(aiReviews)
        .set({ proposedVerdict: null })
        .where(eq(aiReviews.submissionId, pass));

      const list = async (query = "") => {
        const response = await call(`/api/review-desk/ai-passed${query}`, "teacher");
        expect(response.status).toBe(200);
        return (await json<{ rows: AiPassedRow[] }>(response)).rows;
      };
      expect((await list()).map((r) => r.submissionId)).toEqual([pass]);
      expect((await list("?verdict=resubmit")).map((r) => r.submissionId)).toEqual([id]);
      expect((await call("/api/review-desk/ai-passed?verdict=fail", "teacher")).status).toBe(400);

      expect((await check(id, "confirm")).status).toBe(200);
      expect((await check(id, "comment", "書き方を確認しました")).status).toBe(200);
      expect(await row(id)).toMatchObject({ verdict: "resubmit", reviewSource: "ai" });
      expect(await list("?verdict=resubmit&state=unchecked")).toEqual([]);
      const response = await check(id, "overturn", "この見出しで要件を満たしています");
      expect(response.status, await response.clone().text()).toBe(200);
      expect(await row(id)).toMatchObject({
        verdict: "pass",
        reviewSource: "human",
        reviewerId: "teacher",
      });
      const checks = await db
        .select()
        .from(submissionChecks)
        .where(eq(submissionChecks.submissionId, id));
      expect(checks.map((record) => record.result).sort()).toEqual([
        "commented",
        "confirmed",
        "overturned",
      ]);
      const [override] = await db.select().from(aiReviewOverrides);
      expect(override).toMatchObject({
        source: "post-check",
        aiVerdict: "resubmit",
        humanVerdict: "pass",
      });
      const [progress] = await db
        .select()
        .from(taskProgress)
        .where(eq(taskProgress.userId, "learner"));
      expect(progress).toMatchObject({ status: "passed" });
      expect(progress?.passedAt).not.toBeNull();
      expect(
        await db.select().from(skillEvidence).where(eq(skillEvidence.submissionId, id)),
      ).toEqual([expect.objectContaining({ userId: "learner", skillId: "html" })]);
      expect(
        await db.select().from(certificates).where(eq(certificates.userId, "learner")),
      ).toHaveLength(1);
      const notices = await db
        .select()
        .from(notifications)
        .where(eq(notifications.userId, "learner"));
      expect(notices).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            type: "review_completed",
            body: "合格しました。 おめでとうございます。",
            payload: expect.objectContaining({ submission_id: id, verdict: "pass" }),
          }),
        ]),
      );
      expect((await list("?verdict=resubmit&state=checked"))[0]).toMatchObject({
        submissionId: id,
        verdict: "pass",
        checkCount: 3,
      });
      // 集計が使う履歴上の AI 判定は、人が合格に覆した後も再提出。
      await db
        .update(aiReviews)
        .set({ confidence: "medium" })
        .where(eq(aiReviews.submissionId, id));
      const metrics = await json<ReviewMetrics>(await call("/api/review-desk/metrics", "teacher"));
      expect(metrics.practiceMedium).toEqual([expect.objectContaining({ aiPassed: 1 })]);
      expect((await check(id, "overturn", "もう一度")).status).toBe(409);
      expect((await check(id, "confirm")).status).toBe(409);
    });

    it("確認済みにした記録を残し、staff の詳細にだけ返す", async () => {
      const id = await aiPassed();
      const response = await check(id, "confirm");
      expect(response.status, await response.clone().text()).toBe(200);
      const { checks } = await json<{ checks: SubmissionCheckRecord[] }>(response);
      expect(checks).toEqual([
        expect.objectContaining({
          result: "confirmed",
          reviewerId: "teacher",
          reviewerName: "講師",
        }),
      ]);
      expect((await detail(id, "teacher")).checks).toHaveLength(1);
      const learnerView = await detail(id, "learner");
      expect(learnerView).not.toHaveProperty("checks");
      expect(learnerView.staff_comments).toEqual([]);
      expect((await row(id))?.verdict).toBe("pass");
    });

    it("コメントは判定を変えずに足し、受講者へ通知して受講者の詳細に返す", async () => {
      const id = await aiPassed();
      expect((await check(id, "comment")).status).toBe(400);
      const response = await check(id, "comment", "別解として配列の分割代入も試してみましょう");
      expect(response.status).toBe(200);
      expect(await row(id)).toMatchObject({ verdict: "pass", reviewSource: "ai" });
      const [notice] = await db
        .select()
        .from(notifications)
        .where(eq(notifications.type, "review_comment"));
      expect(notice).toMatchObject({
        userId: "learner",
        body: "別解として配列の分割代入も試してみましょう",
        payload: expect.objectContaining({ submission_id: id }),
      });
      const learnerView = await detail(id, "learner");
      expect(learnerView.staff_comments).toEqual([
        expect.objectContaining({ comment: "別解として配列の分割代入も試してみましょう" }),
      ]);
      expect(learnerView).not.toHaveProperty("ai_feedback");
    });

    it("覆すと、この提出の合格・スキルの証拠・初回の合格日・自動の修了を取り消し、理由を知らせる", async () => {
      await db
        .insert(lessonProgress)
        .values({ userId: "learner", lessonId: "reading", completed: true });
      const id = await aiPassed();
      expect(await db.select().from(certificates)).toHaveLength(1);
      expect((await db.select().from(taskProgress))[0]).toMatchObject({ status: "ai-passed" });
      expect((await db.select().from(taskProgress))[0]?.passedAt).not.toBeNull();
      expect((await check(id, "overturn")).status).toBe(400);
      const response = await check(id, "overturn", "見出しが課題の指定と違います");
      expect(response.status, await response.clone().text()).toBe(200);
      expect(await row(id)).toMatchObject({
        verdict: "resubmit",
        reviewSource: "human",
        reviewerId: "teacher",
        reviewNotes: "見出しが課題の指定と違います",
        aiReviewStatus: "confirmed",
      });
      expect(await db.select().from(skillEvidence)).toHaveLength(0);
      const [progress] = await db.select().from(taskProgress);
      expect(progress).toMatchObject({ status: "resubmit", passedAt: null });
      expect(await db.select().from(certificates)).toHaveLength(0);
      expect(await db.select().from(submissionChecks)).toEqual([
        expect.objectContaining({ result: "overturned", comment: "見出しが課題の指定と違います" }),
      ]);
      expect(await db.select().from(aiReviewOverrides)).toEqual([
        expect.objectContaining({
          source: "post-check",
          aiVerdict: "pass",
          humanVerdict: "resubmit",
        }),
      ]);
      const notices = await db
        .select()
        .from(notifications)
        .where(
          and(eq(notifications.userId, "learner"), eq(notifications.type, "review_completed")),
        );
      expect(notices.at(-1)?.body).toContain("見出しが課題の指定と違います");
      // 受講者には AI の返信をもう見せず、覆した理由 (総評) を見せる。
      const learnerView = await detail(id, "learner");
      expect(learnerView).toMatchObject({
        review_notes: "見出しが課題の指定と違います",
      });
      // 覆したあとは、どの操作も 409 (二重の確定を防ぐ)。
      expect((await check(id, "overturn", "もう一度")).status).toBe(409);
      expect((await check(id, "confirm")).status).toBe(409);
    });

    it("覆すのはこの提出の合格だけで、同じ課題の後の合格と証拠は残す", async () => {
      const first = await aiPassed();
      // 後の試行が人の合格になっている (出し直して講師が合格にした)。
      const later = new Date(Date.now() + 60_000);
      await db.batch([
        db.insert(submissions).values({
          id: "later",
          studentId: "learner",
          taskId: fixture.input.taskId,
          taskContentHash: fixture.bundle.contentHash,
          taskKind: "basic",
          stageTitle: "開発環境",
          assignmentTitle: "ページを作る",
          code: "",
          attempt: 2,
          submittedAt: later,
          verdict: "pass",
          status: "passed",
          reviewSource: "human",
          reviewedAt: later,
        }),
        db.insert(submissionReviews).values({
          submissionId: "later",
          source: "human",
          verdict: "pass",
          notes: "",
          createdAt: later,
        }),
        db.insert(skillEvidence).values({
          userId: "learner",
          skillId: "html",
          level: "independent",
          submissionId: "later",
          assisted: false,
        }),
      ]);
      expect((await check(first, "overturn", "見出しが違います")).status).toBe(200);
      expect((await db.select().from(skillEvidence)).map((e) => e.submissionId)).toEqual(["later"]);
      const [progress] = await db.select().from(taskProgress);
      expect(progress?.status).toBe("passed");
      // 初回の合格日は、残っている合格 (後の試行) の日付に付け直す。
      expect(progress?.passedAt?.getTime()).toBe(later.getTime());
    });

    it("一覧は確信度が中を先に、未確認・ステージ・確信度・受講者・日付で絞り込める", async () => {
      const high = await aiPassed("learner", "high");
      const medium = await aiPassed("learner2", "medium");
      const list = async (query = "", as = "teacher") => {
        const response = await call(`/api/review-desk/ai-passed${query}`, as);
        expect(response.status, await response.clone().text()).toBe(200);
        return (await json<{ rows: AiPassedRow[] }>(response)).rows;
      };
      expect((await list()).map((r) => r.submissionId)).toEqual([medium, high]);
      expect((await list())[0]).toMatchObject({
        studentName: "受講者B",
        stageTitle: "開発環境",
        taskTitle: "ページを作る",
        confidence: "medium",
        verdict: "pass",
        checkCount: 0,
        lastCheck: null,
      });
      await check(high, "confirm");
      expect((await list("?state=unchecked")).map((r) => r.submissionId)).toEqual([medium]);
      expect((await list("?state=checked"))[0]).toMatchObject({
        submissionId: high,
        checkCount: 1,
        lastCheck: { result: "confirmed", reviewerName: "講師" },
      });
      expect((await list("?confidence=high")).map((r) => r.submissionId)).toEqual([high]);
      expect((await list("?learnerId=learner2")).map((r) => r.submissionId)).toEqual([medium]);
      expect((await list("?stageId=stage")).length).toBe(2);
      expect(await list("?from=2999-01-01")).toEqual([]);
      expect((await list("", "boss")).length).toBe(2);
      // 受講者は読めない。
      expect((await call("/api/review-desk/ai-passed", "learner")).status).toBe(403);
      expect((await call("/api/review-desk/ai-passed?confidence=low", "teacher")).status).toBe(400);
    });

    it("テストで確定した提出は AI が合格にした提出に出ない", async () => {
      const ai = await aiPassed();
      const now = new Date();
      await db.insert(submissions).values({
        id: "by-tests",
        studentId: "learner",
        taskId: fixture.input.taskId,
        taskContentHash: fixture.bundle.contentHash,
        taskKind: "basic",
        stageTitle: "開発環境",
        assignmentTitle: "ページを作る",
        code: "",
        attempt: 2,
        submittedAt: now,
        verdict: "pass",
        status: "passed",
        reviewSource: "tests",
        reviewedAt: now,
      });
      const response = await call("/api/review-desk/ai-passed", "teacher");
      expect(response.status, await response.clone().text()).toBe(200);
      const rows = (await json<{ rows: { submissionId: string }[] }>(response)).rows;
      expect(rows.map((row) => row.submissionId)).toEqual([ai]);
      expect(rows.map((row) => row.submissionId)).not.toContain("by-tests");
    });
  });

  it("講師・管理者の試行はキュー・事後確認・数字・並べ見に数えず、null の旧提出はキューに残す", async () => {
    const kept = await aiPassed("learner", "medium");
    const staffPass = await aiPassed("learner2", "medium");
    await check(staffPass, "overturn", "確認用の提出");
    historicalOutput = aiOutput({ confidence: "low" });
    const staffDecided = await submit("learner2");
    await runAi();
    await call(`/api/submissions/${staffDecided}`, "teacher", {
      method: "PATCH",
      body: JSON.stringify({ verdict: "pass" }),
    });
    await db
      .insert(submissions)
      .values({ id: "unknown", studentId: null, code: "", stageTitle: "", assignmentTitle: "" });
    for (const role of ["admin"] as const) {
      await db.update(profiles).set({ role }).where(eq(profiles.id, "learner2"));
      const queue = await json<{ rows: { id: string }[] }>(
        await call("/api/submissions", "teacher"),
      );
      expect(queue.rows.map((r) => r.id).sort()).toEqual([kept, "unknown"].sort());
      const passed = await json<{ rows: { submissionId: string }[] }>(
        await call("/api/review-desk/ai-passed", "teacher"),
      );
      expect(passed.rows.map((r) => r.submissionId)).toEqual([kept]);
      const metrics = await json<ReviewMetrics>(await call("/api/review-desk/metrics", "teacher"));
      expect(metrics.practiceMedium).toEqual([
        expect.objectContaining({ aiPassed: 1, checked: 0, overturned: 0 }),
      ]);
      expect(metrics.escalatedByKind).toEqual([]);
      expect(metrics.escalatedByReason).toEqual([]);
      expect(metrics.taskEscalation).toEqual([
        expect.objectContaining({ reviewed: 1, escalated: 0 }),
      ]);
      const board = await json<TaskBoard>(
        await call(
          `/api/review-desk/task-board?taskId=${encodeURIComponent(fixture.input.taskId)}`,
          "teacher",
        ),
      );
      expect(board.submissions.map((r) => r.submissionId)).toEqual([kept]);
      expect(board.items).toEqual([
        expect.objectContaining({ id: "CR-SCOPE-01", met: 1, unmet: 0 }),
        expect.objectContaining({ id: "heading", met: 1, unmet: 0 }),
      ]);
      expect((await call(`/api/submissions/${staffDecided}`, "teacher")).status).toBe(200);
      const mine = await json<{ rows: { id: string }[] }>(
        await call("/api/submissions/mine", "learner2"),
      );
      expect(mine.rows.map((r) => r.id).sort()).toEqual([staffPass, staffDecided].sort());
    }
  });

  it("しきい値の見直しの数字を出し、境目を超えた行に印を付ける", async () => {
    const medium = await aiPassed("learner", "medium");
    await check(medium, "overturn", "命名が規則に合いません");
    historicalOutput = aiOutput({ confidence: "low" });
    const escalated = await submit("learner2");
    await runAi();
    await call(`/api/submissions/${escalated}`, "teacher", {
      method: "PATCH",
      body: JSON.stringify({ verdict: "pass" }),
    });
    const response = await call("/api/review-desk/metrics?days=30", "boss");
    expect(response.status, await response.clone().text()).toBe(200);
    const metrics = await json<ReviewMetrics>(response);
    expect(metrics.practiceMedium).toEqual([
      expect.objectContaining({
        stageTitle: "開発環境",
        aiPassed: 1,
        checked: 1,
        overturned: 1,
        rate: 1,
        exceeds: true,
      }),
    ]);
    expect(metrics.escalatedByKind).toEqual([
      expect.objectContaining({ key: "basic", decided: 1, passedAsIs: 1, rate: 1, exceeds: true }),
    ]);
    expect(metrics.escalatedByReason).toEqual([
      expect.objectContaining({ key: "low-confidence", decided: 1, passedAsIs: 1 }),
    ]);
    expect(metrics.taskEscalation).toEqual([
      expect.objectContaining({ reviewed: 2, escalated: 1, rate: 0.5, exceeds: true }),
    ]);
    expect((await call("/api/review-desk/metrics?days=0", "teacher")).status).toBe(400);
    expect((await call("/api/review-desk/metrics", "learner")).status).toBe(403);
  });

  it("課題ごとの人に回した割合は、AI の結果を当てた提出だけで数える (AI 前の相談は数えない)", async () => {
    await aiPassed("learner", "high");
    historicalOutput = aiOutput({ confidence: "high" });
    // 相談は提出の時点で人に回る (ai_review_status = escalated) が、AI はまだ処理していない。
    await submit("learner2", "consult");
    const taskRows = async () =>
      (await json<ReviewMetrics>(await call("/api/review-desk/metrics", "boss"))).taskEscalation;
    expect(await taskRows()).toEqual([
      expect.objectContaining({ reviewed: 1, escalated: 0, rate: 0, exceeds: false }),
    ]);
    // AI が処理して下書きを当てたあとは、人に回した提出として数える。
    expect(await runAi()).toEqual(["applied"]);
    expect(await taskRows()).toEqual([
      expect.objectContaining({ reviewed: 2, escalated: 1, rate: 0.5 }),
    ]);
  });

  it("照合の記録が壊れた提出があっても、一覧・並べ見・数字を返し、その提出も一覧に出す", async () => {
    historicalOutput = aiOutput({ confidence: "low" });
    const decided = await submit("learner");
    await runAi();
    await call(`/api/submissions/${decided}`, "teacher", {
      method: "PATCH",
      body: JSON.stringify({ verdict: "pass" }),
    });
    // AI の想定外の失敗が上限まで続いた行は、壊れたまま人に回る (giveUpJob)。
    const broken = await submit("learner2", "consult");
    database.sqlite.exec(
      `update submissions set machine_check = '{broken' where id in ('${decided}', '${broken}')`,
    );
    const list = await call("/api/submissions", "teacher");
    expect(list.status, await list.clone().text()).toBe(200);
    const rows = (await json<{ rows: Record<string, unknown>[] }>(list)).rows;
    expect(rows.find((r) => r.id === broken)).toMatchObject({
      ai_review_status: "escalated",
      route_reasons: ["consult"],
    });
    const board = await call(
      `/api/review-desk/task-board?taskId=${encodeURIComponent(fixture.input.taskId)}`,
      "teacher",
    );
    expect(board.status, await board.clone().text()).toBe(200);
    expect((await json<TaskBoard>(board)).submissions).toHaveLength(2);
    const metrics = await call("/api/review-desk/metrics", "teacher");
    expect(metrics.status, await metrics.clone().text()).toBe(200);
    expect((await json<ReviewMetrics>(metrics)).escalatedByKind).toEqual([
      expect.objectContaining({ decided: 1, passedAsIs: 1 }),
    ]);
  });

  it.each([
    ["pass", "passed"],
    ["resubmit", "resubmit"],
  ] as const)(
    "照合の記録が壊れた提出も、詳細を開いて人が確定でき (%s)、受講者の詳細も返す",
    async (verdict, status) => {
      const id = await submit("learner2", "consult");
      database.sqlite.exec(`update submissions set machine_check = '{broken' where id = '${id}'`);
      const staffView = await call(`/api/submissions/${id}`, "teacher");
      expect(staffView.status, await staffView.clone().text()).toBe(200);
      // 壊れた記録は読めないことが分かるように返す (元の文字列は書き換えない)。
      expect((await json<{ row: Record<string, unknown> }>(staffView)).row).toMatchObject({
        machine_check: null,
        broken_records: ["machine_check"],
      });
      const patched = await call(`/api/submissions/${id}`, "teacher", {
        method: "PATCH",
        body: JSON.stringify({ verdict, reviewNotes: "確認しました", expectUndecided: true }),
      });
      expect(patched.status, await patched.clone().text()).toBe(200);
      expect(await row(id)).toMatchObject({ verdict, status, reviewSource: "human" });
      const [raw] = database.sqlite
        .prepare("select machine_check from submissions where id = ?")
        .all(id) as { machine_check: string }[];
      expect(raw?.machine_check).toBe("{broken");
      const learnerView = await call(`/api/submissions/${id}`, "learner2");
      expect(learnerView.status, await learnerView.clone().text()).toBe(200);
      expect((await json<{ row: Record<string, unknown> }>(learnerView)).row).not.toHaveProperty(
        "broken_records",
      );
      expect((await call("/api/submissions/mine", "learner2")).status).toBe(200);
    },
  );

  describe("同じ課題の提出を並べて見る", () => {
    it("ルーブリックを改訂しても、前の版の項目の結果を題名つきで残す", async () => {
      const unmet = aiOutput({ confidence: "high" });
      unmet.rubric[1] = { ...unmet.rubric[1], result: "unmet" } as AiReviewOutput["rubric"][number];
      historicalOutput = unmet;
      await submit("learner");
      await runAi();
      // 課題の項目 heading を title-heading に改名した (seed で今の定義だけが変わる)。
      const [task] = await db.select().from(tasks);
      const definition = JSON.parse(task?.definition ?? "{}") as {
        review: { rubric: { id: string; criterion: string; required: boolean }[] };
      };
      definition.review.rubric = [
        { id: "title-heading", criterion: "題名の見出しが内容を表している", required: true },
      ];
      await db.update(tasks).set({ definition: JSON.stringify(definition) });
      const response = await call(
        `/api/review-desk/task-board?taskId=${encodeURIComponent(fixture.input.taskId)}`,
        "teacher",
      );
      const loaded = await json<TaskBoard>(response);
      expect(loaded.items).toEqual([
        expect.objectContaining({ id: "CR-SCOPE-01", current: true, met: 1 }),
        expect.objectContaining({ id: "title-heading", current: true, met: 0, unmet: 0 }),
        expect.objectContaining({
          id: "heading",
          current: false,
          criterion: "見出しが内容を表している",
          unmet: 1,
        }),
      ]);
    });

    it("受講者ごとの最新の提出と、項目ごとの「満たさない」を数え、発見教材に回せる", async () => {
      const unmet = aiOutput({ confidence: "high" });
      unmet.rubric[1] = { ...unmet.rubric[1], result: "unmet" } as AiReviewOutput["rubric"][number];
      historicalOutput = unmet;
      await submit("learner");
      await runAi();
      const latest = await submit("learner");
      await submit("learner2");
      await runAi();
      const board = (query = "", as = "teacher") =>
        call(
          `/api/review-desk/task-board?taskId=${encodeURIComponent(fixture.input.taskId)}${query}`,
          as,
        );
      const response = await board();
      expect(response.status, await response.clone().text()).toBe(200);
      const loaded = await json<TaskBoard>(response);
      expect(loaded.task).toMatchObject({
        title: "ページを作る",
        pattern: "html-page",
        stageId: "stage",
      });
      expect(loaded.submissions).toHaveLength(2);
      expect(loaded.submissions.find((s) => s.studentId === "learner")?.submissionId).toBe(latest);
      const asBoss = await json<TaskBoard>(await board("", "boss"));
      expect(asBoss.submissions.map((s) => s.studentId).sort()).toEqual(
        loaded.submissions.map((s) => s.studentId).sort(),
      );
      expect(loaded.items).toEqual([
        expect.objectContaining({
          id: "CR-SCOPE-01",
          criterion: "課題で求めていない処理・要素を残していない。",
          met: 2,
        }),
        expect.objectContaining({ id: "heading", unmet: 2 }),
      ]);
      const route = (rubricId: string, as = "teacher") =>
        post("/api/review-desk/task-board/discovery", as, {
          taskId: fixture.input.taskId,
          rubricId,
        });
      const routed = await route("heading");
      expect(routed.status).toBe(200);
      expect(await db.select().from(discoveryRequests)).toEqual([
        expect.objectContaining({
          stageId: "stage",
          origin: "review_common",
          topic: "課題「ページを作る」: 見出しが内容を表している",
        }),
      ]);
      expect((await route("missing")).status).toBe(400);
    });
  });

  describe("コメント集", () => {
    const create = (body: unknown, as = "teacher") => post("/api/review-templates", as, body);

    it("パターンごとに作り、課題に当てはまるものだけを返し、直して消せる", async () => {
      const made = await create({
        stageId: "stage",
        pattern: "html-page",
        ruleId: "CR-SCOPE-01",
        violation: "見出しを飾りに使う",
        body: "見出しは内容の構造を表す要素です。",
      });
      expect(made.status, await made.clone().text()).toBe(201);
      const { template } = await json<{ template: ReviewCommentTemplate }>(made);
      expect(template).toMatchObject({ pattern: "html-page", createdByName: "講師" });
      await create({ stageId: "stage", pattern: "other", violation: "別", body: "別のパターン" });
      await create({ violation: "共通", body: "すべてのステージの定型コメント" }, "boss");
      const listed = async (query: string) =>
        (
          await json<{ templates: ReviewCommentTemplate[] }>(
            await call(`/api/review-templates${query}`, "teacher"),
          )
        ).templates.map((t) => t.violation);
      expect((await listed("?stageId=stage&pattern=html-page")).sort()).toEqual(
        ["共通", "見出しを飾りに使う"].sort(),
      );
      expect(await listed("")).toHaveLength(3);
      const patched = await call(`/api/review-templates/${template.id}`, "teacher", {
        method: "PATCH",
        body: JSON.stringify({ body: "見出しは h1〜h6 で、内容の構造を表します。" }),
      });
      expect((await json<{ template: ReviewCommentTemplate }>(patched)).template.body).toBe(
        "見出しは h1〜h6 で、内容の構造を表します。",
      );
      expect(
        (await call(`/api/review-templates/${template.id}`, "teacher", { method: "DELETE" }))
          .status,
      ).toBe(200);
      expect(await listed("")).toHaveLength(2);
    });

    it("空の項目と、無いステージと、受講者からの作成を止める", async () => {
      expect((await create({ violation: "", body: "x" })).status).toBe(400);
      expect((await create({ stageId: "missing-stage", violation: "x", body: "y" })).status).toBe(
        400,
      );
      expect((await create({ violation: "x", body: "y" }, "learner")).status).toBe(403);
    });
  });
});
