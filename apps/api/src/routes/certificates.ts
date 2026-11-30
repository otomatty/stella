import { integrationGroupFilter } from "../lib/integrations.js";
import { inIds } from "../lib/sql-in.js";
import type { ProblemHashCache } from "../lib/task-problem-hashes.js";
import { manualCompletionCounts, taskCompletionCounts } from "../lib/task-completion.js";
/**
 * 修了判定 / 成績台帳 / 修了証 API
 * (旧 compute_course_completion / get_my_course_completion / get_course_gradebook /
 *  issue_certificate / verify_certificate RPC + certificates RLS の置き換え / Issue #26)。
 *
 * 採点・判定はすべてサーバ側で行い、 クライアントはスコアや判定を改竄できない。
 * verify は匿名実行可 (cert_code から公開情報のみ返す)。
 */

import { Hono } from "hono";
import { and, desc, eq, sql } from "drizzle-orm";

import { getDb } from "../db/client.js";
import {
  certificates,
  stages,
  enrollments,
  lessonProgress,
  lessons,
  profiles,
  quizAttempts,
  quizzes,
  sections,
  submissions,
} from "../db/schema.js";
import {
  errorResponse,
  getCaller,
  requireAdmin,
  ApiError,
  isStaffRole,
  requireReturning,
} from "../lib/authz.js";
import type { Caller } from "../lib/authz.js";
import { clientIp, recordAudit } from "../lib/audit.js";
import { D1_MAX_BOUND_PARAMS, chunk } from "../lib/enrollment-bulk.js";
import { learnerOnly } from "../lib/learner-scope.js";
import {
  isProblemStepLesson,
  isProblemTaskOverviewLesson,
  loadCompletedProblemSteps,
  loadPassedOverviewLessons,
} from "../lib/lesson-progress-write.js";
import { passCountsForLesson } from "../lib/reviewed-progress.js";
import { isCatalogAudience, learnerCanSeeGrantedStage } from "../lib/stage-audience.js";
import {
  autoCompleteEligibleStages,
  completionMet,
  computeUserStageCompletions,
  genCertCode,
  stageCompletionCounts,
} from "../lib/stage-auto-complete.js";
import { recordStagePathEvents } from "../lib/stage-path-events.js";
import type { Db } from "../db/client.js";
import type { Env } from "../env.js";
import { achievementFromSnapshot } from "@stella/shared/cms/certificate-achievement";
import { DISPLAY_NAME } from "@stella/shared/brand/display";
import type { StageCompletion, GradebookEntry } from "@stella/shared/cms/types";

export const certificatesRoute = new Hono<{ Bindings: Env }>();

const CERT_COLS = {
  id: certificates.id,
  user_id: certificates.userId,
  stage_id: certificates.stageId,
  cert_code: certificates.certCode,
  issued_by: certificates.issuedBy,
  issued_at: certificates.issuedAt,
  criteria_snapshot: certificates.criteriaSnapshot,
  recipient_name: certificates.recipientName,
  stage_title: certificates.stageTitle,
  issuer_name: certificates.issuerName,
  revoked: certificates.revoked,
} as const;

/**
 * (受講者, ステージ) の達成状況を集計する (旧 compute_course_completion)。
 * 認可: 本人、または staff。対象のユーザーかステージが無ければ null。
 */
async function computeStageCompletion(
  db: Db,
  caller: Caller,
  userId: string,
  stageId: string,
): Promise<StageCompletion | null> {
  const stageRows = await db.select().from(stages).where(eq(stages.id, stageId)).limit(1);
  const stage = stageRows[0];
  if (!stage) return null;

  const isStaff = isStaffRole(caller.role);
  if (!(userId === caller.id || isStaff)) return null;

  // 受講者はカタログに無い専用星の題名・条件を UUID 直叩きで取れない。
  // staff の成績台帳 / 発行は全ステージを見る。
  if (!isStaff && !isCatalogAudience(stage.audience)) {
    const visible = await learnerCanSeeGrantedStage(db, caller.id, stageId);
    if (!visible) return null;
  }

  const target = await db
    .select({ id: profiles.id })
    .from(profiles)
    .where(eq(profiles.id, userId))
    .limit(1);
  if (!target[0]) return null;

  const counts = await stageCompletionCounts(db, stage, userId);
  const met = completionMet(stage, counts);

  const certRows = await db
    .select({ certCode: certificates.certCode })
    .from(certificates)
    .where(and(eq(certificates.userId, userId), eq(certificates.stageId, stageId)))
    .limit(1);

  return {
    user_id: userId,
    stage_id: stageId,
    stage_title: stage.title,
    total_lessons: counts.totalLessons,
    completed_lessons: counts.completedLessons,
    total_quizzes: counts.totalQuizzes,
    passed_quizzes: counts.passedQuizzes,
    total_assignments: counts.totalAssignments,
    passed_assignments: counts.passedAssignments,
    criteria: {
      require_all_lessons: stage.requireAllLessons,
      require_quiz_pass: stage.requireQuizPass,
      require_assignment_pass: stage.requireAssignmentPass,
      auto_issue_certificate: stage.autoIssueCertificate,
    },
    met,
    has_certificate: certRows.length > 0,
    cert_code: certRows[0]?.certCode ?? null,
  };
}

/**
 * 複数受講者 × 1 ステージの達成状況を一定回数のクエリで一括集計する (gradebook 用 / N+1 回避)。
 * computeStageCompletion と同じ判定ロジックをメモリ上で適用する。 認可は呼び出し側 (staff) で担保。
 */
async function batchComputeCompletions(
  db: Db,
  stage: typeof stages.$inferSelect,
  userIds: string[],
  cache: ProblemHashCache,
): Promise<Map<string, StageCompletion>> {
  const result = new Map<string, StageCompletion>();
  if (userIds.length === 0) return result;
  const stageId = stage.id;

  const lessonRows = await db
    .select({
      id: lessons.id,
      type: lessons.type,
      problemStep: isProblemStepLesson(sql`lessons.id`),
      problemOverview: isProblemTaskOverviewLesson(sql`lessons.id`),
    })
    .from(lessons)
    .innerJoin(sections, eq(sections.id, lessons.sectionId))
    .where(eq(sections.stageId, stageId));
  const assignmentLessonIds = lessonRows
    .filter((l) => l.type === "assignment" || l.type === "code")
    .map((l) => l.id);
  const totalLessons = lessonRows.length;

  const quizRows = await db
    .select({ id: quizzes.id })
    .from(quizzes)
    .innerJoin(lessons, eq(lessons.id, quizzes.lessonId))
    .innerJoin(sections, eq(sections.id, lessons.sectionId))
    .where(eq(sections.stageId, stageId));
  const quizIds = quizRows.map((q) => q.id);
  const totalQuizzes = quizIds.length;
  const totalAssignments = assignmentLessonIds.length;

  // 受講者 id だけを刻み、レッスンなどの所属は JOIN でステージに絞る。
  const progressRows: { userId: string; lessonId: string }[] = [];
  const quizPassRows: { userId: string; quizId: string }[] = [];
  const assignPassRows: { userId: string | null; lessonId: string | null }[] = [];
  const certRows: { userId: string; certCode: string }[] = [];
  for (const userIdChunk of chunk(userIds, D1_MAX_BOUND_PARAMS - 10)) {
    progressRows.push(
      ...(await db
        .select({ userId: lessonProgress.userId, lessonId: lessonProgress.lessonId })
        .from(lessonProgress)
        .innerJoin(lessons, eq(lessons.id, lessonProgress.lessonId))
        .innerJoin(sections, eq(sections.id, lessons.sectionId))
        .where(
          and(
            eq(lessonProgress.completed, true),
            sql`not ${isProblemStepLesson(sql`lessons.id`)}`,
            sql`not ${isProblemTaskOverviewLesson(sql`lessons.id`)}`,
            inIds(lessonProgress.userId, userIdChunk),
            eq(sections.stageId, stageId),
          ),
        )),
    );
    quizPassRows.push(
      ...(await db
        .select({ userId: quizAttempts.userId, quizId: quizAttempts.quizId })
        .from(quizAttempts)
        .innerJoin(quizzes, eq(quizzes.id, quizAttempts.quizId))
        .innerJoin(lessons, eq(lessons.id, quizzes.lessonId))
        .innerJoin(sections, eq(sections.id, lessons.sectionId))
        .where(
          and(
            eq(quizAttempts.passed, true),
            inIds(quizAttempts.userId, userIdChunk),
            eq(sections.stageId, stageId),
          ),
        )),
    );
    assignPassRows.push(
      ...(await db
        .select({ userId: submissions.studentId, lessonId: submissions.lessonId })
        .from(submissions)
        .innerJoin(lessons, eq(lessons.id, submissions.lessonId))
        .innerJoin(sections, eq(sections.id, lessons.sectionId))
        .where(
          and(
            eq(submissions.verdict, "pass"),
            inIds(submissions.studentId, userIdChunk),
            eq(sections.stageId, stageId),
            passCountsForLesson(),
          ),
        )),
    );
    certRows.push(
      ...(await db
        .select({ userId: certificates.userId, certCode: certificates.certCode })
        .from(certificates)
        .where(and(eq(certificates.stageId, stageId), inIds(certificates.userId, userIdChunk)))),
    );
  }

  const setBy = <T>(rows: T[], key: (r: T) => string | null, val: (r: T) => string | null) => {
    const m = new Map<string, Set<string>>();
    for (const r of rows) {
      const k = key(r);
      const v = val(r);
      if (!k || !v) continue;
      const s = m.get(k) ?? new Set<string>();
      s.add(v);
      m.set(k, s);
    }
    return m;
  };
  progressRows.push(
    ...(await loadCompletedProblemSteps(
      db,
      userIds,
      lessonRows.filter((row) => row.problemStep).map((row) => row.id),
      cache,
    )),
  );
  progressRows.push(
    ...(await loadPassedOverviewLessons(
      db,
      userIds,
      lessonRows.filter((row) => row.problemOverview).map((row) => row.id),
    )),
  );
  const doneByUser = setBy(
    progressRows,
    (r) => r.userId,
    (r) => r.lessonId,
  );
  const quizByUser = setBy(
    quizPassRows,
    (r) => r.userId,
    (r) => r.quizId,
  );
  const assignByUser = setBy(
    assignPassRows,
    (r) => r.userId,
    (r) => r.lessonId,
  );
  const certByUser = new Map<string, string>();
  for (const r of certRows) certByUser.set(r.userId, r.certCode);

  const taskCounts = stage.format === 2 ? await taskCompletionCounts(db, stageId, userIds) : null;
  for (const userId of userIds) {
    const completedLessons = doneByUser.get(userId)?.size ?? 0;
    const passedQuizzes = quizByUser.get(userId)?.size ?? 0;
    const passedAssignments =
      (assignByUser.get(userId)?.size ?? 0) + (taskCounts?.passed.get(userId)?.size ?? 0);
    const totalTaskAssignments = totalAssignments + (taskCounts?.total ?? 0);
    const met = completionMet(stage, {
      totalLessons,
      completedLessons,
      totalQuizzes,
      passedQuizzes,
      totalAssignments: totalTaskAssignments,
      passedAssignments,
    });
    const certCode = certByUser.get(userId) ?? null;
    result.set(userId, {
      user_id: userId,
      stage_id: stageId,
      stage_title: stage.title,
      total_lessons: totalLessons,
      completed_lessons: completedLessons,
      total_quizzes: totalQuizzes,
      passed_quizzes: passedQuizzes,
      total_assignments: totalTaskAssignments,
      passed_assignments: passedAssignments,
      criteria: {
        require_all_lessons: stage.requireAllLessons,
        require_quiz_pass: stage.requireQuizPass,
        require_assignment_pass: stage.requireAssignmentPass,
        auto_issue_certificate: stage.autoIssueCertificate,
      },
      met,
      has_certificate: certCode != null,
      cert_code: certCode,
    });
  }
  return result;
}

/** 受講者本人の修了証一覧 (発行日降順)。 */
certificatesRoute.get("/api/certificates/mine", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    // 条件達成済みなのに未発行のステージをここで埋める (自動発行の導入前に達成して
    // いた受講者の救済)。best-effort — 失敗しても一覧はそのまま返る。
    // 埋めたぶんは `cleared_stages` で返し、画面がクリアの通知と受講ステージ一覧の
    // 取り直しに使う — 黙って埋めると、並走して取得した一覧側だけが古いまま残る。
    const clearedStages = await autoCompleteEligibleStages(db, caller, caller.id, clientIp(c));
    const rows = await db
      .select(CERT_COLS)
      .from(certificates)
      .where(eq(certificates.userId, caller.id))
      .orderBy(desc(certificates.issuedAt));
    return c.json({ rows, cleared_stages: clearedStages });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** 本人の active な受講登録の達成状況をまとめて返す。 */
certificatesRoute.get("/api/certificates/completions", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const rows = await db
      .select({ stage: stages })
      .from(enrollments)
      .innerJoin(stages, eq(stages.id, enrollments.stageId))
      .where(and(eq(enrollments.userId, caller.id), eq(enrollments.status, "active")));
    const completions = await computeUserStageCompletions(
      db,
      caller.id,
      rows.map((row) => row.stage),
    );
    return c.json({ completions });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** 受講者本人の、 あるステージの達成状況。 */
certificatesRoute.get("/api/certificates/completion/:stageId", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    const completion = await computeStageCompletion(db, caller, caller.id, c.req.param("stageId"));
    return c.json({ completion });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** staff 向け: ステージの成績台帳 (受講者 × 達成状況)。 */
certificatesRoute.get("/api/certificates/gradebook/:stageId", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    requireAdmin(caller);
    const stageId = c.req.param("stageId");

    const stageRows = await db.select().from(stages).where(eq(stages.id, stageId)).limit(1);
    const stage = stageRows[0];
    if (!stage) {
      throw new ApiError("ステージが見つかりません", 404);
    }

    const enrolled = await db
      .select({
        userId: enrollments.userId,
        displayName: profiles.displayName,
        initials: profiles.initials,
        email: profiles.email,
        status: enrollments.status,
        dueAt: enrollments.dueAt,
        enrolledAt: enrollments.enrolledAt,
      })
      .from(enrollments)
      .innerJoin(profiles, eq(profiles.id, enrollments.userId))
      .where(
        and(
          eq(enrollments.stageId, stageId),
          learnerOnly(enrollments.userId),
          integrationGroupFilter(enrollments.userId, c.req.query("groupId")),
        ),
      )
      .orderBy(profiles.displayName);

    // 受講者ごとに computeStageCompletion を呼ぶと N+1 になり Workers の subrequest
    // 上限を超え得るため、 全受講者分を一定回数のクエリで一括集計する。
    const cache: ProblemHashCache = new Map();
    const userIds = enrolled.map((e) => e.userId);
    const completions = await batchComputeCompletions(db, stage, userIds, cache);
    const manualCounts = await manualCompletionCounts(db, stageId, userIds, cache);
    const rows: GradebookEntry[] = enrolled.map((e) => ({
      user_id: e.userId,
      display_name: e.displayName,
      initials: e.initials,
      email: e.email,
      enrollment_status: e.status,
      due_at: e.dueAt ? e.dueAt.toISOString() : null,
      enrolled_at: e.enrolledAt.toISOString(),
      manual_tasks: manualCounts.get(e.userId)?.manual_tasks ?? 0,
      manual_problems: manualCounts.get(e.userId)?.manual_problems ?? 0,
      completion: completions.get(e.userId) ?? null,
    }));

    return c.json({
      gradebook: {
        stage_id: stageId,
        stage_title: stage.title,
        criteria: {
          require_all_lessons: stage.requireAllLessons,
          require_quiz_pass: stage.requireQuizPass,
          require_assignment_pass: stage.requireAssignmentPass,
          auto_issue_certificate: stage.autoIssueCertificate,
        },
        rows,
      },
    });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/**
 * 修了証を発行する (基準達成が前提・べき等)。**staff 専用。**
 *
 * 受講者の手動発行 (`auto_issue_certificate` ステージの本人発行) は廃止した — 条件を
 * 満たした時点でサーバが自動発行する (`lib/stage-auto-complete.ts`)。ここに残るのは
 * 講師承認ステージの発行と、Gradebook からの手動発行だけ。
 */
certificatesRoute.post("/api/certificates/issue", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    requireAdmin(caller);
    const body = (await c.req.json()) as { stageId: string; userId: string };
    const { stageId, userId } = body;
    if (!stageId || !userId) throw new ApiError("stageId / userId が必要です", 400);

    const stageRows = await db.select().from(stages).where(eq(stages.id, stageId)).limit(1);
    const stage = stageRows[0];
    if (!stage) {
      throw new ApiError("stage not found", 404);
    }
    // 対象がそのステージに受講登録済みであること。
    const enr = await db
      .select({ id: enrollments.id })
      .from(enrollments)
      .where(and(eq(enrollments.userId, userId), eq(enrollments.stageId, stageId)))
      .limit(1);
    if (!enr[0]) throw new ApiError("user is not enrolled in this stage", 403);

    const completion = await computeStageCompletion(db, caller, userId, stageId);
    if (!completion) throw new ApiError("cannot evaluate completion", 400);
    if (!completion.met) throw new ApiError("completion criteria not met", 409);

    // 既発行ならべき等に返す。
    const existing = await db
      .select(CERT_COLS)
      .from(certificates)
      .where(and(eq(certificates.userId, userId), eq(certificates.stageId, stageId)))
      .limit(1);
    if (existing[0]) {
      return c.json({ certificate: { ...toIssued(existing[0]), already_existed: true } });
    }

    const recipientRows = await db
      .select({ name: profiles.displayName })
      .from(profiles)
      .where(eq(profiles.id, userId))
      .limit(1);
    if (!recipientRows[0]) throw new ApiError("recipient profile not found", 404);

    const inserted = await db
      .insert(certificates)
      .values({
        userId,
        stageId,
        certCode: genCertCode(),
        issuedBy: caller.id,
        criteriaSnapshot: completion as unknown as Record<string, unknown>,
        recipientName: recipientRows[0].name,
        stageTitle: stage.title,
        issuerName: DISPLAY_NAME,
      })
      .onConflictDoNothing({ target: [certificates.userId, certificates.stageId] })
      .returning(CERT_COLS);

    if (!inserted[0]) {
      // 競合で既発行になっていた場合は既存を返す。
      const again = await db
        .select(CERT_COLS)
        .from(certificates)
        .where(and(eq(certificates.userId, userId), eq(certificates.stageId, stageId)))
        .limit(1);
      return c.json({
        certificate: {
          ...toIssued(requireReturning(again, "certificate lookup")),
          already_existed: true,
        },
      });
    }

    // enrollment を completed にする。
    await db
      .update(enrollments)
      .set({ status: "completed", completedAt: new Date() })
      .where(and(eq(enrollments.userId, userId), eq(enrollments.stageId, stageId)));

    // 学習経路の統計 (「星が点いた」)。修了証は 1 人 1 ステージ 1 枚なので、ここを通るのは
    // 新規発行のときだけ (既発行は上で早期 return している)。
    await recordStagePathEvents(db, "cleared", [{ userId, stageId }]);

    // 新規発行時のみ記録する (べき等な再取得は操作ではない)。
    await recordAudit(db, caller, {
      action: "certificate_issue",
      targetType: "certificate",
      targetId: inserted[0].id,
      ip: clientIp(c),
      metadata: {
        cert_code: inserted[0].cert_code,
        stage_id: stageId,
        user_id: userId,
        auto_issued: false,
      },
    });

    return c.json({ certificate: { ...toIssued(inserted[0]), already_existed: false } });
  } catch (err) {
    return errorResponse(c, err);
  }
});

function toIssued(row: {
  id: string;
  cert_code: string;
  stage_id: string;
  user_id: string;
  issued_at: Date;
  recipient_name: string;
  stage_title: string;
  issuer_name: string;
  revoked: boolean;
}) {
  return {
    id: row.id,
    cert_code: row.cert_code,
    stage_id: row.stage_id,
    user_id: row.user_id,
    issued_at: row.issued_at.toISOString(),
    recipient_name: row.recipient_name,
    stage_title: row.stage_title,
    issuer_name: row.issuer_name,
    revoked: row.revoked,
  };
}

/** cert_code から真正性を検証する (匿名実行可)。 */
certificatesRoute.get("/api/certificates/verify/:certCode", async (c) => {
  try {
    const raw = c.req.param("certCode");
    const certCode = raw?.trim().toUpperCase();
    if (!certCode) return c.json({ verification: null });
    const db = getDb(c.env);
    const rows = await db
      .select({
        cert_code: certificates.certCode,
        recipient_name: certificates.recipientName,
        stage_title: certificates.stageTitle,
        issuer_name: certificates.issuerName,
        issued_at: certificates.issuedAt,
        revoked: certificates.revoked,
        criteria_snapshot: certificates.criteriaSnapshot,
      })
      .from(certificates)
      .where(eq(certificates.certCode, certCode))
      .limit(1);
    const cert = rows[0];
    if (!cert) {
      return c.json({ verification: { valid: false, reason: "not_found" } });
    }
    if (cert.revoked) {
      return c.json({
        verification: { valid: false, reason: "revoked", cert_code: cert.cert_code },
      });
    }
    return c.json({
      verification: {
        valid: true,
        achievement: achievementFromSnapshot(cert.criteria_snapshot),
        cert_code: cert.cert_code,
        recipient_name: cert.recipient_name,
        stage_title: cert.stage_title,
        issuer_name: cert.issuer_name,
        issued_at: cert.issued_at.toISOString(),
      },
    });
  } catch (err) {
    return errorResponse(c, err);
  }
});
