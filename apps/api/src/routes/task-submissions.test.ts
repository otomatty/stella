import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { eq } from "drizzle-orm";
import { submissionFixture } from "@stella/shared/testing/task-submission";
import { getDb } from "../db/client.js";
import {
  auditLogs,
  certificates,
  enrollments,
  lessonProgress,
  lessons,
  notifications,
  profiles,
  quizAttempts,
  quizzes,
  resourceLocks,
  sections,
  skillEvidence,
  skills,
  stages,
  submissionReviews,
  submissionFiles,
  submissions,
  taskProgress,
  taskRevisions,
  tasks,
  tenants,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { reviewTaskSubmission } from "../lib/task-submission.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { certificatesRoute } from "./certificates.js";
import { lessonProgressRoute } from "./lesson-progress.js";
import { reportsRoute } from "./reports.js";
import { submissionsRoute } from "./submissions.js";

describe("課題の提出から人の合格まで (実 SQLite / R2)", () => {
  let database: ReturnType<typeof sqliteD1>;
  let env: Env;
  let db: ReturnType<typeof getDb>;
  let fixture: Awaited<ReturnType<typeof submissionFixture>>;
  let token: string;
  let instructorToken: string;
  let objects: Map<string, Uint8Array>;
  const caller = {
    id: "teacher",
    role: "admin" as const,
    name: "講師",
    email: null,
  };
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
    fixture = await submissionFixture();
    await db.batch([
      db.insert(tenants).values({ id: "ses", name: "テスト" }),
      db.insert(profiles).values([
        { id: "learner", displayName: "受講者", role: "student" },
        { id: "teacher", displayName: "講師", role: "admin" },
        { id: "other", displayName: "他の受講者", role: "student" },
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
      db.insert(enrollments).values({ userId: "learner", stageId: "stage", status: "active" }),
      db.insert(tasks).values({
        id: fixture.input.taskId,
        sectionId: "unit",
        title: "課題",
        kind: "basic",
        pattern: "page",
        skills: { uses: [], assesses: ["html"] },
        estimatedMinutes: 10,
        order: 0,
        contentHash: fixture.bundle.contentHash,
        definition: JSON.stringify({
          submit: { explanation: true, debuggingRecord: false },
          skills: { assesses: ["html"] },
        }),
        bundle: JSON.stringify(fixture.bundle),
      }),
      db.insert(taskRevisions).values({
        taskId: fixture.input.taskId,
        contentHash: fixture.bundle.contentHash,
        definition: JSON.stringify({
          submit: { explanation: true, debuggingRecord: false },
          skills: { assesses: ["html"] },
        }),
        bundle: JSON.stringify(fixture.bundle),
      }),
      db.insert(skills).values({ id: "html", title: "HTML" }),
      db.insert(lessonProgress).values({ userId: "learner", lessonId: "reading", completed: true }),
    ]);
    token = await signAccessToken("test-secret", "learner", "test@example.com");
    instructorToken = await signAccessToken("test-secret", "teacher", "teacher@example.com");
  });
  afterEach(() => database.sqlite.close());
  async function submit() {
    const id = crypto.randomUUID();
    const { problems: _problems, ...manifest } = fixture.bundle.manifest;
    const [row] = await db
      .insert(submissions)
      .values({
        id,
        taskId: fixture.input.taskId,
        studentId: "learner",
        stageTitle: "開発環境",
        assignmentTitle: "課題",
        code: "",
        taskContentHash: fixture.bundle.contentHash,
        taskSnapshot: { ...fixture.bundle, manifest },
        assessedSkills: ["html"],
        taskKind: "basic",
        aiReviewStatus: "escalated",
      })
      .returning({ id: submissions.id, attempt: submissions.attempt });
    for (const f of fixture.input.localResult.files) {
      const key = `submissions/${id}/${f.path}`;
      objects.set(key, Buffer.from(fixture.bundle.files[f.path], "base64"));
      await db.insert(submissionFiles).values({
        submissionId: id,
        path: f.path,
        objectKey: key,
        bytes: f.bytes,
        sha256: f.sha256,
      });
    }
    return row;
  }

  it("受講・成績・修了証レポートの明細と合計は講師・管理者を除き、null の提出は残す", async () => {
    await db.insert(profiles).values({ id: "boss", displayName: "管理者", role: "admin" });
    await db.insert(quizzes).values({ id: "quiz", lessonId: "reading" });
    for (const userId of ["learner", "teacher", "boss"]) {
      if (userId !== "learner")
        await db.insert(enrollments).values({ userId, stageId: "stage", status: "active" });
      await db
        .insert(quizAttempts)
        .values({ quizId: "quiz", userId, score: 1, maxScore: 1, passed: true });
      await db.insert(certificates).values({
        userId,
        stageId: "stage",
        certCode: `cert-${userId}`,
        recipientName: userId,
        stageTitle: "開発環境",
        issuerName: "テスト",
      });
      await db.insert(submissions).values({
        id: `sub-${userId}`,
        studentId: userId,
        code: "",
        stageTitle: "開発環境",
        assignmentTitle: "課題",
      });
    }
    await db
      .insert(submissions)
      .values({ id: "unknown", studentId: null, code: "", stageTitle: "", assignmentTitle: "" });
    const { app } = mountTestApp(env, reportsRoute);
    const adminToken = await signAccessToken("test-secret", "boss", "boss@example.com");
    const report = async (type: string, query = "") => {
      const response = await request(app, env, `/api/reports/${type}${query}`, {
        token: adminToken,
      });
      expect(response.status, await response.clone().text()).toBe(200);
      return (
        await json<{
          report: { total: number; rows: { user_id: string | null; kind?: string }[] };
        }>(response)
      ).report;
    };
    for (const type of ["enrollments", "certificates"]) {
      const result = await report(type);
      expect(result.total).toBe(1);
      expect(result.rows.map((r) => r.user_id)).toEqual(["learner"]);
      expect(await report(type, "?limit=1&offset=1")).toMatchObject({ total: 1, rows: [] });
    }
    const grades = await report("grades");
    expect(grades.total).toBe(3);
    expect(grades.rows.filter((r) => r.kind === "quiz").map((r) => r.user_id)).toEqual(["learner"]);
    expect(grades.rows.filter((r) => r.kind === "assignment").map((r) => r.user_id)).toEqual(
      expect.arrayContaining(["learner", null]),
    );
    expect(await report("grades", "?limit=1&offset=3")).toMatchObject({ total: 3, rows: [] });
  });

  it("一覧は提出ごとの記録を返さず、詳細だけが返す", async () => {
    const row = await submit();
    const { app } = mountTestApp(env, submissionsRoute);
    const detailKeys = [
      "task_snapshot",
      "local_result",
      "test_hashes",
      "debugging_record",
      "machine_check",
    ];
    for (const [path, as] of [
      ["/api/submissions", instructorToken],
      ["/api/submissions/mine", token],
    ] as const) {
      const response = await request(app, env, path, { token: as });
      expect(response.status, await response.clone().text()).toBe(200);
      const { rows } = await json<{ rows: Record<string, unknown>[] }>(response);
      expect(rows[0]).toMatchObject({ id: row.id, task_id: fixture.input.taskId });
      for (const key of detailKeys) expect(rows[0]).not.toHaveProperty(key);
    }
    const detail = await request(app, env, `/api/submissions/${row.id}`, {
      token: instructorToken,
    });
    const { row: full } = await json<{ row: Record<string, unknown> }>(detail);
    for (const key of detailKeys) expect(full).toHaveProperty(key);
    expect(full).not.toHaveProperty("support_log");
    expect(full.task_snapshot).toMatchObject({ contentHash: fixture.bundle.contentHash });
  });
  it("人の合格はスキル証拠を保存しステージをクリアする", async () => {
    const row = await submit();
    const { app } = mountTestApp(env, submissionsRoute);
    const response = await request(app, env, `/api/submissions/${row.id}`, {
      method: "PATCH",
      token: instructorToken,
      body: JSON.stringify({ verdict: "pass", reviewNotes: "よい実装です" }),
    });
    expect(response.status, await response.clone().text()).toBe(200);
    expect((await db.select().from(taskProgress))[0].status).toBe("passed");
    expect((await db.select().from(skillEvidence))[0]).toMatchObject({
      userId: "learner",
      skillId: "html",
      submissionId: row.id,
      level: "independent",
      assisted: false,
    });
    expect((await db.select().from(submissionReviews))[0].taskContentHash).toBe(
      fixture.bundle.contentHash,
    );
    expect((await db.select().from(certificates)).length).toBe(1);
  });
  it.each(["resubmit", "fail"] as const)(
    "合格から%sへの訂正を通知し、判定が同じ保存や総評だけの編集では通知しない",
    async (corrected) => {
      const row = await submit();
      const { app } = mountTestApp(env, submissionsRoute);
      const patch = async (body: object) => {
        const response = await request(app, env, `/api/submissions/${row.id}`, {
          method: "PATCH",
          token: instructorToken,
          body: JSON.stringify(body),
        });
        expect(response.status, await response.clone().text()).toBe(200);
      };
      const notices = () =>
        db.select().from(notifications).where(eq(notifications.type, "review_completed"));
      await patch({ verdict: "pass" });
      expect((await notices()).length).toBe(1);
      const firstPassedAt = (await db.select().from(taskProgress))[0].passedAt;
      expect(firstPassedAt).toBeInstanceOf(Date);
      await patch({ verdict: corrected, reviewNotes: "判定を訂正しました" });
      expect((await notices()).length).toBe(2);
      const correction = (await notices()).find((n) => n.payload.verdict === corrected);
      expect(correction?.title).toContain("レビュー結果が変更されました");
      expect(correction?.payload.submission_id).toBe(row.id);
      expect((await db.select().from(certificates)).length).toBe(0);
      expect((await db.select().from(taskProgress))[0].status).toBe("resubmit");
      await patch({ verdict: corrected, reviewNotes: "同じ判定を保存" });
      await patch({ reviewNotes: "総評だけを編集" });
      expect((await notices()).length).toBe(2);
      await patch({ verdict: "pass" });
      expect((await notices()).length).toBe(3);
      expect((await db.select().from(taskProgress))[0].passedAt).toEqual(firstPassedAt);
    },
  );
  it("同じ提出への確定が重なっても、初回の確定と訂正を 1 回ずつ通知する", async () => {
    await db.insert(lessons).values({
      id: "assignment",
      sectionId: "unit",
      type: "assignment",
      title: "演習",
      assignmentId: "exercise",
    });
    const { app } = mountTestApp(env, submissionsRoute);
    const legacy = await request(app, env, "/api/submissions", {
      method: "POST",
      token,
      body: JSON.stringify({
        lessonId: "assignment",
        assignmentId: "exercise",
        stageTitle: "開発環境",
        assignmentTitle: "演習",
        code: "x",
        priority: "normal",
      }),
    });
    expect(legacy.status, await legacy.clone().text()).toBe(200);
    const legacyId = (await json<{ row: { id: string } }>(legacy)).row.id;
    const task = await submit();
    for (const [id, lockId] of [
      [task.id, `task-submission:ses:learner:${fixture.input.taskId}`],
      [legacyId, `submission-review:${legacyId}`],
    ]) {
      // 判定の書き込みを先に塞ぎ、両方の要求が保存前の行を読んでから書き込みを待つようにする。
      await db
        .insert(resourceLocks)
        .values({ id: lockId, holder: "test", expiresAt: new Date(Date.now() + 60_000) });
      const released = new Promise<void>((resolve) =>
        setTimeout(() => {
          void db
            .delete(resourceLocks)
            .where(eq(resourceLocks.id, lockId))
            .then(() => resolve());
        }, 100),
      );
      const responses = await Promise.all(
        (["pass", "fail"] as const).map((verdict) =>
          request(app, env, `/api/submissions/${id}`, {
            method: "PATCH",
            token: instructorToken,
            body: JSON.stringify({ verdict }),
          }),
        ),
      );
      await released;
      for (const r of responses) expect(r.status, await r.clone().text()).toBe(200);
      const notices = (
        await db.select().from(notifications).where(eq(notifications.type, "review_completed"))
      ).filter((n) => n.payload.submission_id === id);
      expect(notices).toHaveLength(2);
      expect(notices.filter((n) => n.title.endsWith("が完了しました"))).toHaveLength(1);
      expect(notices.filter((n) => n.title.endsWith("結果が変更されました"))).toHaveLength(1);
      expect(new Set(notices.map((n) => n.payload.verdict))).toEqual(new Set(["pass", "fail"]));
    }
  });

  it("他人と未受講者は提出コードを取得・提出できない", async () => {
    const row = await submit();
    const { app } = mountTestApp(env, submissionsRoute);
    const other = await signAccessToken("test-secret", "other", "other@example.com");
    expect((await request(app, env, `/api/submissions/${row.id}`, { token: other })).status).toBe(
      403,
    );
    token = other;
    expect(
      (
        await request(app, env, "/api/submissions", {
          token,
          method: "POST",
          body: JSON.stringify(fixture.input),
        })
      ).status,
    ).toBe(404);
    expect(
      (
        await request(app, env, `/api/submissions/${row.id}`, {
          token,
          method: "PATCH",
          body: JSON.stringify({ verdict: "pass" }),
        })
      ).status,
    ).toBe(403);
  });

  describe("確認Bの定着", () => {
    const DAY = 86_400_000;
    const hash = "c".repeat(64);
    beforeEach(async () => {
      await db.insert(tasks).values(
        (
          [
            ["check-a", "assessment-a", "page"],
            ["check-b", "assessment-b", "page"],
            ["check-a2", "assessment-a", "page"],
            // 別パターンのAは、このBの前提にしない。
            ["check-a-form", "assessment-a", "form"],
          ] as const
        ).map(([id, kind, pattern], i) => ({
          id,
          sectionId: "unit",
          title: id,
          kind,
          pattern,
          skills: { uses: [], assesses: ["html"] },
          estimatedMinutes: 10,
          order: i + 1,
          contentHash: hash,
          definition: "{}",
          bundle: "{}",
        })),
      );
    });
    /** 確認課題の提出を作り、講師が合格にする。 */
    async function passCheck(
      taskId: string,
      kind: string,
      submittedAt: Date,
      version: { contentHash: string; skills: string[]; attempt?: number } = {
        contentHash: hash,
        skills: ["html"],
      },
    ) {
      const id = crypto.randomUUID();
      await db.insert(submissions).values({
        id,
        studentId: "learner",
        stageTitle: "開発環境",
        assignmentTitle: taskId,
        code: "",
        taskId,
        taskKind: kind,
        taskContentHash: version.contentHash,
        assessedSkills: version.skills,
        attempt: version.attempt ?? 1,
        submittedAt,
      });
      await reviewTaskSubmission(db, caller, id, "pass", "");
      return id;
    }
    const levelOf = async (submissionId: string) =>
      (await db.select().from(skillEvidence).where(eq(skillEvidence.submissionId, submissionId)))[0]
        ?.level;
    /** 同じパターンの確認Aに合格し、初回合格日を過去にずらす (合格日は DB のトリガーが入れる)。 */
    async function passA(passedAt: number) {
      const ids: string[] = [];
      for (const taskId of ["check-a", "check-a2"]) {
        ids.push(await passCheck(taskId, "assessment-a", new Date(passedAt)));
        await db
          .update(taskProgress)
          .set({ passedAt: new Date(passedAt) })
          .where(eq(taskProgress.taskId, taskId));
      }
      return ids;
    }

    it("無関係な課題の古い証跡では、確認Aに合格していないBを定着にしない", async () => {
      const basic = await submit();
      await reviewTaskSubmission(db, caller, basic.id, "pass", "");
      await db.update(skillEvidence).set({ createdAt: new Date(Date.now() - 30 * DAY) });
      const b = await passCheck("check-b", "assessment-b", new Date());
      expect(await levelOf(b)).toBe("independent");
    });

    it("確認Aの合格から7日たつ前に解いたBは、後でレビューしても定着にしない", async () => {
      const aPassed = Date.now() - 10 * DAY;
      await passA(aPassed);
      const b = await passCheck("check-b", "assessment-b", new Date(aPassed + 3 * DAY));
      expect(await levelOf(b)).toBe("independent");
    });

    it("同じ単元・パターンの確認Aの合格から7日後以降に解いたBを定着にする", async () => {
      const aPassed = Date.now() - 10 * DAY;
      await passA(aPassed);
      const b = await passCheck("check-b", "assessment-b", new Date(aPassed + 8 * DAY));
      expect(await levelOf(b)).toBe("retained");
    });

    it("同じパターンの確認Aのどれかの合格が訂正されたら、Bを定着にしない", async () => {
      const aPassed = Date.now() - 10 * DAY;
      const [, a2] = await passA(aPassed);
      // 同じ版のまま訂正しても passed_at はトリガーが残すが、状態は合格でなくなる。
      await reviewTaskSubmission(db, caller, a2, "resubmit", "訂正");
      const [corrected] = await db
        .select()
        .from(taskProgress)
        .where(eq(taskProgress.taskId, "check-a2"));
      expect(corrected).toMatchObject({ status: "resubmit", passedAt: new Date(aPassed) });
      const b = await passCheck("check-b", "assessment-b", new Date(aPassed + 8 * DAY));
      expect(await levelOf(b)).toBe("independent");
    });

    it("定着にしたあとで確認Aの合格を訂正したらBは自力に戻り、合格に戻せば定着に戻る", async () => {
      const aPassed = Date.now() - 10 * DAY;
      const [, a2] = await passA(aPassed);
      const b = await passCheck("check-b", "assessment-b", new Date(aPassed + 8 * DAY));
      expect(await levelOf(b)).toBe("retained");
      await reviewTaskSubmission(db, caller, a2, "fail", "訂正");
      expect(await levelOf(b)).toBe("independent");
      await reviewTaskSubmission(db, caller, a2, "pass", "再訂正");
      expect(await levelOf(b)).toBe("retained");
    });

    it("確認Aの教材が更新されたら、旧版への合格ではBを定着にしない", async () => {
      const aPassed = Date.now() - 10 * DAY;
      await passA(aPassed);
      await db
        .update(tasks)
        .set({ contentHash: "d".repeat(64) })
        .where(eq(tasks.id, "check-a2"));
      const b = await passCheck("check-b", "assessment-b", new Date(aPassed + 8 * DAY));
      expect(await levelOf(b)).toBe("independent");
    });

    it("確認Aの新しい版で確かめなくなったスキルは、旧版の証跡ではBを定着にしない", async () => {
      const aPassed = Date.now() - 10 * DAY;
      await passA(aPassed);
      // 確認Aを改訂し、html ではなく css を確かめる版にする。受講者は新しい版にも合格する。
      const revised = { contentHash: "e".repeat(64), skills: ["css"], attempt: 2 };
      await db.insert(skills).values({ id: "css", title: "CSS" });
      for (const taskId of ["check-a", "check-a2"]) {
        await db
          .update(tasks)
          .set({ contentHash: revised.contentHash })
          .where(eq(tasks.id, taskId));
        await passCheck(taskId, "assessment-a", new Date(aPassed), revised);
        await db
          .update(taskProgress)
          .set({ passedAt: new Date(aPassed) })
          .where(eq(taskProgress.taskId, taskId));
      }
      // 確認Aは今の版で合格しているので、前提そのものは満たす (css なら定着になる)。
      expect(
        (await db.select().from(taskProgress)).filter((p) => p.taskId.startsWith("check-a")),
      ).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ taskId: "check-a", contentHash: revised.contentHash }),
          expect.objectContaining({ taskId: "check-a2", contentHash: revised.contentHash }),
        ]),
      );
      const b = await passCheck("check-b", "assessment-b", new Date(aPassed + 8 * DAY), {
        contentHash: hash,
        skills: ["html", "css"],
      });
      const levels = await db
        .select({ skillId: skillEvidence.skillId, level: skillEvidence.level })
        .from(skillEvidence)
        .where(eq(skillEvidence.submissionId, b));
      expect(Object.fromEntries(levels.map((l) => [l.skillId, l.level]))).toEqual({
        html: "independent",
        css: "retained",
      });
    });
  });

  it("CMS の提出レッスンは未添削でも別の行に提出を保存する", async () => {
    await db.insert(lessons).values({
      id: "assignment",
      sectionId: "unit",
      type: "assignment",
      title: "演習",
      assignmentId: "exercise",
    });
    const { app } = mountTestApp(env, submissionsRoute);
    const body = {
      lessonId: "assignment",
      assignmentId: "exercise",
      stageTitle: "開発環境",
      assignmentTitle: "演習",
      code: "x",
      priority: "normal",
      explanation: "実装と確認の説明",
    };
    const submitted = await request(app, env, "/api/submissions", {
      method: "POST",
      token,
      body: JSON.stringify(body),
    });
    expect(submitted.status, await submitted.clone().text()).toBe(200);
    const { row } = await json<{ row: { id: string; explanation: string } }>(submitted);
    expect(row.explanation).toBe(body.explanation);
    const retry = await request(app, env, "/api/submissions", {
      method: "POST",
      token,
      body: JSON.stringify({ ...body, explanation: "再確認の説明" }),
    });
    expect(retry.status, await retry.clone().text()).toBe(200);
    const { row: second } = await json<{
      row: { id: string; assignment_id: string; explanation: string; attempt: number };
    }>(retry);
    expect(second).toMatchObject({
      assignment_id: "exercise",
      explanation: "再確認の説明",
      attempt: 2,
    });
    expect(second.id).not.toBe(row.id);
    expect(
      (
        await request(app, env, `/api/submissions/${row.id}`, {
          method: "PATCH",
          token: instructorToken,
          body: JSON.stringify({ verdict: "pass" }),
        })
      ).status,
    ).toBe(200);
    const mine = await json<{
      rows: { id: string; verdict: string | null; status: string; explanation: string }[];
    }>(await request(app, env, "/api/submissions/mine", { token }));
    expect(mine.rows).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: row.id, verdict: "pass", explanation: body.explanation }),
        expect.objectContaining({ id: second.id, verdict: null, status: "pending" }),
      ]),
    );
  });

  const progressOf = async (lessonId: string) =>
    (await db.select().from(lessonProgress).where(eq(lessonProgress.lessonId, lessonId)))[0]
      ?.completed;

  /** 旧形式の提出 (受講者が lesson_id / assignment_id を送る) を作り、講師が判定する。 */
  async function reviewAssignment(
    lessonId: string,
    assignmentId: string,
    verdict: "pass" | "resubmit",
  ) {
    const { app } = mountTestApp(env, submissionsRoute);
    const submitted = await request(app, env, "/api/submissions", {
      method: "POST",
      token,
      body: JSON.stringify({
        lessonId,
        assignmentId,
        stageTitle: "開発環境",
        assignmentTitle: "演習",
        code: "x",
        priority: "normal",
      }),
    });
    expect(submitted.status, await submitted.clone().text()).toBe(200);
    const { row } = await json<{ row: { id: string } }>(submitted);
    const reviewed = await request(app, env, `/api/submissions/${row.id}`, {
      method: "PATCH",
      token: instructorToken,
      body: JSON.stringify({ verdict }),
    });
    expect(reviewed.status, await reviewed.clone().text()).toBe(200);
    return row.id;
  }

  describe("CMS の提出レッスンの修了条件", () => {
    /** レッスンの完了とレビュー合格を済ませたステージ。 */
    async function selfCompletedStage(issuedBy: string | null = null) {
      await db.batch([
        db.insert(stages).values({
          id: "legacy",
          slug: "legacy-ts",
          title: "旧ステージ",
          status: "published",
          requireAssignmentPass: true,
        }),
        db.insert(sections).values({ id: "legacy-unit", stageId: "legacy", title: "演習" }),
        db.insert(lessons).values({
          id: "cms-assignment",
          sectionId: "legacy-unit",
          type: "assignment",
          title: "演習",
          assignmentId: "exercise",
        }),
        db.insert(enrollments).values({
          userId: "learner",
          stageId: "legacy",
          status: "completed",
          completedAt: new Date("2026-01-01T00:00:00Z"),
        }),
        db.insert(lessonProgress).values({
          userId: "learner",
          lessonId: "cms-assignment",
          completed: true,
          updatedAt: new Date("2026-01-01T00:00:00Z"),
        }),
        db.insert(certificates).values({
          userId: "learner",
          stageId: "legacy",
          certCode: "FLC-2026-0000-0001",
          issuedBy,
          recipientName: "受講者",
          stageTitle: "旧ステージ",
          issuerName: "テスト",
        }),
      ]);
      return reviewAssignment("cms-assignment", "exercise", "pass");
    }
    async function syncCompleted(updatedAt: string) {
      const { app } = mountTestApp(env, lessonProgressRoute);
      const response = await request(app, env, "/api/lesson-progress", {
        method: "POST",
        token,
        body: JSON.stringify({
          rows: [
            {
              lesson_id: "cms-assignment",
              completed: true,
              last_page: null,
              viewed_pages: [],
              watched_sec: null,
              updated_at: updatedAt,
            },
          ],
        }),
      });
      expect(response.status, await response.clone().text()).toBe(200);
    }
    const legacyCertificates = () =>
      db.select().from(certificates).where(eq(certificates.stageId, "legacy"));
    const legacyEnrollment = async () =>
      (await db.select().from(enrollments).where(eq(enrollments.stageId, "legacy")))[0]?.status;

    async function removePass(id: string) {
      const { app } = mountTestApp(env, submissionsRoute);
      const response = await request(app, env, `/api/submissions/${id}`, {
        method: "PATCH",
        token: instructorToken,
        body: JSON.stringify({ verdict: "resubmit" }),
      });
      expect(response.status, await response.clone().text()).toBe(200);
    }

    it("合格の取り消しで自動発行の修了証と受講登録の修了を巻き戻す", async () => {
      await removePass(await selfCompletedStage());
      expect(await progressOf("cms-assignment")).toBe(true);
      expect(await legacyCertificates()).toHaveLength(0);
      expect(await legacyEnrollment()).toBe("active");
      const audits = await db
        .select()
        .from(auditLogs)
        .where(eq(auditLogs.action, "certificate_reclaim"));
      expect(audits).toHaveLength(1);
      expect(audits[0].metadata).toMatchObject({ stage_id: "legacy", user_id: "learner" });
    });

    it("古い進捗の同期や別の合格が残る判定訂正では巻き戻さない", async () => {
      const first = await selfCompletedStage();
      await syncCompleted("2025-12-31T00:00:00.000Z");
      await reviewAssignment("cms-assignment", "exercise", "pass");
      await removePass(first);
      expect(await progressOf("cms-assignment")).toBe(true);
      expect(await legacyCertificates()).toHaveLength(1);
      expect(await legacyEnrollment()).toBe("completed");
    });

    it("管理者が発行した修了証は合格を取り消しても残す", async () => {
      await removePass(await selfCompletedStage("teacher"));
      expect(await legacyCertificates()).toHaveLength(1);
      expect(await legacyEnrollment()).toBe("completed");
    });

    it("レッスンが完了していても、レビューに合格するまで修了しない", async () => {
      // 学習の進捗は完了済みで、レビューの合格はまだ無い。
      await db.batch([
        db.insert(stages).values({
          id: "legacy",
          slug: "legacy-ts",
          title: "旧ステージ",
          status: "published",
          requireAssignmentPass: true,
        }),
        db.insert(sections).values({ id: "legacy-unit", stageId: "legacy", title: "演習" }),
        db.insert(lessons).values({
          id: "cms-assignment",
          sectionId: "legacy-unit",
          type: "assignment",
          title: "演習",
          assignmentId: "exercise",
        }),
        db.insert(enrollments).values({
          userId: "learner",
          stageId: "legacy",
          status: "active",
        }),
        db.insert(lessonProgress).values({
          userId: "learner",
          lessonId: "cms-assignment",
          completed: true,
          updatedAt: new Date("2026-01-01T00:00:00Z"),
        }),
      ]);
      const { app } = mountTestApp(env, certificatesRoute);
      const passedAssignments = async () => {
        const mine = await json<{ completion: { passed_assignments: number } }>(
          await request(app, env, "/api/certificates/completion/legacy", { token }),
        );
        const { gradebook } = await json<{
          gradebook: {
            rows: { user_id: string; completion: { passed_assignments: number } | null }[];
          };
        }>(
          await request(app, env, "/api/certificates/gradebook/legacy", {
            token: instructorToken,
          }),
        );
        return [
          mine.completion.passed_assignments,
          gradebook.rows.find((r) => r.user_id === "learner")?.completion?.passed_assignments,
        ];
      };

      expect(await passedAssignments()).toEqual([0, 0]);
      expect(await legacyCertificates()).toHaveLength(0);
      expect(await legacyEnrollment()).toBe("active");

      await reviewAssignment("cms-assignment", "exercise", "pass");
      expect(await passedAssignments()).toEqual([1, 1]);
      expect(await legacyCertificates()).toHaveLength(1);
      expect(await legacyEnrollment()).toBe("completed");
    });
  });
});
