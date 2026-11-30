/**
 * 分析ダッシュボード API (旧 get_tenant_analytics RPC / Issue #28)。
 *
 * 管理者のみ実行できる。KPI と小テストのつまずきを SQL で集計し、
 * 月次の集計は日本時間の月初を境界とする。
 */

import { STUDY_TZ_OFFSET_MIN } from "@stella/shared/study/activity";
import { and, asc, count, desc, eq, gte, lt, ne, type SQL, sql } from "drizzle-orm";
import { Hono } from "hono";

import {
  certificates,
  stages,
  enrollments,
  lessonProgress,
  profiles,
  quizAttemptResults,
  quizQuestions,
} from "../db/schema.js";
import { errorResponse, getCaller, requireAdmin } from "../lib/authz.js";
import { learnerOnly } from "../lib/learner-scope.js";
import type { Env } from "../env.js";

export const analyticsRoute = new Hono<{ Bindings: Env }>();

function countWhere(condition: SQL, alias: string): SQL.Aliased<number> {
  return sql<number>`count(*) filter (where ${condition})`.as(alias);
}

function completionPercent(completed: number, total: number): number {
  return total === 0 ? 0 : Math.round((completed * 100) / total);
}

/** 管理者ダッシュボード用の KPI 一式。 */
analyticsRoute.get("/api/analytics/tenant", async (c) => {
  try {
    const { caller, db } = await getCaller(c);
    requireAdmin(caller);
    const now = new Date();
    const offsetMs = STUDY_TZ_OFFSET_MIN * 60_000;
    const studyNow = new Date(now.getTime() + offsetMs);
    const year = studyNow.getUTCFullYear();
    const monthIndex = studyNow.getUTCMonth();
    const monthStart = new Date(Date.UTC(year, monthIndex, 1) - offsetMs);
    const prevMonthStart = new Date(Date.UTC(year, monthIndex - 1, 1) - offsetMs);
    const trendStart = new Date(Date.UTC(year, monthIndex - 11, 1) - offsetMs);
    const nextMonthStart = new Date(Date.UTC(year, monthIndex + 1, 1) - offsetMs);

    const enabledLearner = and(eq(profiles.role, "student"), ne(profiles.disabled, true));
    const learnerEnrollments = learnerOnly(enrollments.userId);
    const activeEnrollment = eq(enrollments.status, "active");
    const completedEnrollment = eq(enrollments.status, "completed");
    // enrolled_at はミリ秒で保存されるため、時差を加えてから Unix 秒に換算する。
    const enrollmentMonth =
      sql<string>`strftime('%Y-%m', (${enrollments.enrolledAt} + ${offsetMs}) / 1000.0, 'unixepoch')`.as(
        "month",
      );

    const [kpis, stumbles] = await Promise.all([
      db.batch([
        db.select({ total: count() }).from(profiles).where(enabledLearner),
        db
          .select({
            activeLearners: sql<number>`count(distinct ${enrollments.userId}) filter (
              where ${activeEnrollment} and ${enrollments.userId} in (
                select ${profiles.id} from ${profiles} where ${enabledLearner}
              )
            )`,
            total: count(),
            active: countWhere(activeEnrollment, "active"),
            completed: countWhere(completedEnrollment, "completed"),
            expired: countWhere(eq(enrollments.status, "expired"), "expired"),
            thisMonth: countWhere(gte(enrollments.enrolledAt, monthStart), "this_month"),
            prevMonth: countWhere(
              sql`${gte(enrollments.enrolledAt, prevMonthStart)} and ${lt(enrollments.enrolledAt, monthStart)}`,
              "prev_month",
            ),
          })
          .from(enrollments)
          .where(learnerEnrollments),
        db
          .select({
            total: count(),
            thisMonth: countWhere(gte(certificates.issuedAt, monthStart), "this_month"),
          })
          .from(certificates)
          .where(and(eq(certificates.revoked, false), learnerOnly(certificates.userId))),
        db
          .select({
            users: sql<number>`count(distinct ${lessonProgress.userId})`,
            totalSec: sql<number>`coalesce(sum(${lessonProgress.watchedSec}), 0)`,
          })
          .from(lessonProgress)
          .where(learnerOnly(lessonProgress.userId)),
        db
          .select({ month: enrollmentMonth, count: count() })
          .from(enrollments)
          .where(
            and(
              learnerEnrollments,
              gte(enrollments.enrolledAt, trendStart),
              lt(enrollments.enrolledAt, nextMonthStart),
            ),
          )
          .groupBy(({ month }) => month),
        db
          .select({
            stage_id: stages.id,
            name: stages.title,
            n: count(),
            completed: countWhere(completedEnrollment, "completed"),
          })
          .from(enrollments)
          .innerJoin(stages, eq(enrollments.stageId, stages.id))
          .where(learnerEnrollments)
          .groupBy(stages.id, stages.title),
      ]),
      computeStumbles(db),
    ]);
    const [[learners], [enrollment], [certs], [progress], trendRows, stageRows] = kpis;

    const avgStudyHours =
      progress.users === 0 ? 0 : Math.round((progress.totalSec / progress.users / 3600) * 10) / 10;

    const countsByMonth = new Map(trendRows.map(({ month, count }) => [month, count]));
    const trend = Array.from({ length: 12 }, (_, i) => {
      const date = new Date(Date.UTC(year, monthIndex - 11 + i, 1));
      const month = date.toISOString().slice(0, 7);
      return { month, label: `${date.getUTCMonth() + 1}月`, count: countsByMonth.get(month) ?? 0 };
    });

    const completionByStage = stageRows
      .map(({ stage_id, name, n, completed }) => ({
        stage_id,
        name,
        n,
        pct: completionPercent(completed, n),
      }))
      .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));

    return c.json({
      analytics: {
        active_learners: enrollment.activeLearners,
        total_learners: learners.total,
        completion_rate: completionPercent(enrollment.completed, enrollment.total),
        certs_this_month: certs.thisMonth,
        certs_total: certs.total,
        avg_study_hours: avgStudyHours,
        new_enrollments_this_month: enrollment.thisMonth,
        new_enrollments_prev_month: enrollment.prevMonth,
        enrollment_trend: trend,
        completion_by_stage: completionByStage,
        stumbles,
        status_breakdown: {
          active: enrollment.active,
          completed: enrollment.completed,
          expired: enrollment.expired,
        },
        generated_at: now.toISOString(),
      },
    });
  } catch (err) {
    return errorResponse(c, err);
  }
});

/** 設問ごとの正答率を集計し、低い順に最大 8 件返す。 */
async function computeStumbles(
  db: Awaited<ReturnType<typeof getCaller>>["db"],
): Promise<Array<{ question_id: string; prompt: string; n: number; correct_pct: number }>> {
  const n = count();
  const correctPct = sql<number>`round(sum(${quizAttemptResults.correct}) * 100.0 / ${n})`;
  return db
    .select({
      question_id: quizAttemptResults.questionId,
      prompt: quizQuestions.prompt,
      n,
      correct_pct: correctPct,
    })
    .from(quizAttemptResults)
    .innerJoin(quizQuestions, eq(quizQuestions.id, quizAttemptResults.questionId))
    .where(learnerOnly(quizAttemptResults.userId))
    .groupBy(quizAttemptResults.questionId)
    .orderBy(asc(correctPct), desc(n), asc(quizAttemptResults.questionId))
    .limit(8);
}
