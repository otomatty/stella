import {
  dailyMissionProgress,
  evaluatePointAwards,
  type MissionCounts,
  nextStreakMilestone,
  pendingPointAwards,
  POINT_STREAK_LOOKBACK_DAYS,
  type PointAward,
  pointAwardWindowStart,
  type PointsMineResponse,
  streakEndingOn,
} from "@stella/shared/points";
import {
  addStudyDays,
  computeStreaks,
  isActive,
  studyDateStartMs,
  toStudyDate,
} from "@stella/shared/study/activity";
import { and, desc, eq, gte, isNotNull, isNull, lt, ne, or, sql } from "drizzle-orm";

import type { Db } from "../db/client.js";
import { monitorD1Binds } from "../db/monitor-d1-binds.js";
import {
  enrollments,
  pointAccounts,
  pointLedger,
  reviewCards,
  reviewLogs,
  stages,
  studyActivity,
  submissions,
  taskProblemResults,
} from "../db/schema.js";
import { type Caller, requireReturning } from "./authz.js";
import { chunk, D1_MAX_BOUND_PARAMS } from "./enrollment-bulk.js";
import { loadStudyDays } from "./skill-map-data.js";
import { selectAccessibleCards } from "./srs-access.js";

function getAccount(db: Db, userId: string) {
  return db
    .select({
      balance: pointAccounts.balance,
      earned_total: pointAccounts.earnedTotal,
      started_on: pointAccounts.startedOn,
    })
    .from(pointAccounts)
    .where(eq(pointAccounts.userId, userId))
    .limit(1);
}

async function loadPointEvents(
  db: Db,
  userId: string,
  from: string,
  today: string,
  startedOn: string,
) {
  const start = new Date(studyDateStartMs(from));
  const end = new Date(studyDateStartMs(addStudyDays(today, 1)));
  const accountStart = new Date(studyDateStartMs(startedOn));
  return Promise.all([
    db
      .select({ at: reviewLogs.answeredAt })
      .from(reviewLogs)
      .where(
        and(
          eq(reviewLogs.userId, userId),
          ne(reviewLogs.source, "retry"),
          gte(reviewLogs.answeredAt, start),
          lt(reviewLogs.answeredAt, end),
        ),
      ),
    db
      .select({ at: submissions.submittedAt })
      .from(submissions)
      .where(
        and(
          eq(submissions.studentId, userId),
          isNotNull(submissions.taskId),
          or(isNull(submissions.reviewSource), ne(submissions.reviewSource, "manual")),
          or(isNull(submissions.submissionMode), ne(submissions.submissionMode, "consult")),
          gte(submissions.submittedAt, start),
          lt(submissions.submittedAt, end),
        ),
      ),
    db
      .select({ at: taskProblemResults.firstPassedAt })
      .from(taskProblemResults)
      .where(
        and(
          eq(taskProblemResults.userId, userId),
          ne(taskProblemResults.source, "manual"),
          // 一括ドリルを分けて引き継いだだけの行は、新しい提出に数えない。
          sql`(${taskProblemResults.creditHash} is null or ${taskProblemResults.attempts} > 0)`,
          sql`coalesce(${taskProblemResults.styleStatus}, '') not in ('pending', 'fix')`,
          gte(taskProblemResults.firstPassedAt, start),
          lt(taskProblemResults.firstPassedAt, end),
        ),
      ),
    db
      .select({ stage_id: enrollments.stageId, at: enrollments.completedAt })
      .from(enrollments)
      .where(
        and(
          eq(enrollments.userId, userId),
          gte(enrollments.completedAt, accountStart),
          lt(enrollments.completedAt, end),
        ),
      ),
  ]);
}

/** 履歴の境界をまたぐ連続学習は、日付の集合を 365 日ずつ読み直してつなぐ。 */
async function loadPrecedingStreak(db: Db, userId: string, before: string): Promise<number> {
  let total = 0;
  let end = before;
  while (true) {
    const from = addStudyDays(end, -POINT_STREAK_LOOKBACK_DAYS);
    const rows = await db
      .select({
        date: studyActivity.date,
        watched_sec: studyActivity.watchedSec,
        completed_lessons: studyActivity.completedLessons,
      })
      .from(studyActivity)
      .where(
        and(
          eq(studyActivity.userId, userId),
          gte(studyActivity.date, from),
          lt(studyActivity.date, end),
        ),
      );
    const activeDays = new Set(rows.filter(isActive).map(({ date }) => date));
    const days = streakEndingOn(activeDays, addStudyDays(end, -1));
    total += days;
    if (days < POINT_STREAK_LOOKBACK_DAYS) return total;
    end = from;
  }
}

async function writeAwards(
  d1: D1Database,
  userId: string,
  today: string,
  now: number,
  awards: PointAward[],
): Promise<PointAward[]> {
  const binding = monitorD1Binds(d1);
  const createAccount = binding
    .prepare(
      `INSERT INTO point_accounts (user_id, started_on, created_at, updated_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT (user_id) DO NOTHING`,
    )
    .bind(userId, today, now, now);

  const rowsPerStatement = Math.floor((D1_MAX_BOUND_PARAMS - 2) / 6);
  const inserts = chunk(awards, rowsPerStatement).map((part) =>
    binding
      .prepare(
        `WITH awards (id, kind, ref_key, delta, study_date, stage_id) AS (
           VALUES ${part.map(() => "(?, ?, ?, ?, ?, ?)").join(", ")}
         )
         INSERT INTO point_ledger (id, user_id, kind, ref_key, delta, study_date, stage_id, created_at)
         SELECT awards.id, account.user_id, awards.kind, awards.ref_key, awards.delta,
                awards.study_date, awards.stage_id, ?
         FROM awards JOIN point_accounts AS account ON account.user_id = ?
         WHERE awards.study_date >= account.started_on
         ON CONFLICT (user_id, kind, ref_key) DO NOTHING
         RETURNING kind, ref_key, delta, study_date, stage_id`,
      )
      .bind(
        ...part.flatMap((row) => [
          crypto.randomUUID(),
          row.kind,
          row.ref_key,
          row.delta,
          row.study_date,
          row.stage_id,
        ]),
        now,
        userId,
      ),
  );

  // 日付をまたいで口座の初回作成が競合しても、実際に保存された started_on で判定する。
  const [, ...written] = await binding.batch<PointAward>([createAccount, ...inserts]);
  return written.flatMap((result) => result.results);
}

export async function loadPointsMine(
  db: Db,
  binding: D1Database,
  caller: Caller,
  now = Date.now(),
): Promise<PointsMineResponse> {
  const today = toStudyDate(now);
  const historyStart = addStudyDays(today, 1 - POINT_STREAK_LOOKBACK_DAYS);
  const [[account], studyDays] = await Promise.all([
    getAccount(db, caller.id),
    loadStudyDays(db, caller, historyStart),
  ]);
  const startedOn = account?.started_on ?? today;
  const from = pointAwardWindowStart(today, startedOn);
  const activeDays = new Set(
    studyDays.filter((day) => day.date <= today && isActive(day)).map(({ date }) => date),
  );
  const [events, precedingStreak] = await Promise.all([
    loadPointEvents(db, caller.id, from, today, startedOn),
    activeDays.has(historyStart) ? loadPrecedingStreak(db, caller.id, historyStart) : 0,
  ]);

  const [reviews, taskSubmissions, problemSubmissions, completions] = events;
  const facts = new Map<string, MissionCounts>();
  for (let date = from; date <= today; date = addStudyDays(date, 1)) {
    facts.set(date, { lesson: 0, review: 0, task: 0 });
  }
  for (const day of studyDays) {
    const counts = facts.get(day.date);
    if (counts) counts.lesson = day.completed_lessons;
  }
  for (const { at } of reviews) {
    const counts = facts.get(toStudyDate(at));
    if (counts) counts.review++;
  }
  for (const { at } of [...taskSubmissions, ...problemSubmissions]) {
    const counts = facts.get(toStudyDate(at));
    if (counts) counts.task++;
  }

  const candidates = evaluatePointAwards({
    today,
    startedOn,
    facts,
    activeDays,
    precedingStreak,
    stageClears: completions.flatMap(({ stage_id, at }) =>
      at === null ? [] : [{ stage_id, study_date: toStudyDate(at) }],
    ),
  });
  const existing =
    candidates.length === 0
      ? []
      : await db
          .select({ kind: pointLedger.kind, ref_key: pointLedger.refKey })
          .from(pointLedger)
          .where(
            and(
              eq(pointLedger.userId, caller.id),
              or(eq(pointLedger.kind, "stage_clear"), gte(pointLedger.studyDate, from)),
            ),
          );

  const pending = pendingPointAwards(candidates, existing);
  const awarded =
    !account || pending.length > 0
      ? await writeAwards(binding, caller.id, today, now, pending)
      : [];
  const [accounts, recent] = await db.batch([
    getAccount(db, caller.id),
    db
      .select({
        kind: pointLedger.kind,
        ref_key: pointLedger.refKey,
        delta: pointLedger.delta,
        study_date: pointLedger.studyDate,
        stage_id: pointLedger.stageId,
        stage_title: stages.title,
        created_at: pointLedger.createdAt,
      })
      .from(pointLedger)
      .leftJoin(stages, eq(stages.id, pointLedger.stageId))
      .where(eq(pointLedger.userId, caller.id))
      .orderBy(desc(pointLedger.createdAt), desc(pointLedger.id))
      .limit(20),
  ]);

  const current = computeStreaks(studyDays, today).current;
  const reachesHistoryStart =
    current === POINT_STREAK_LOOKBACK_DAYS ||
    (current === POINT_STREAK_LOOKBACK_DAYS - 1 && !activeDays.has(today));
  const nextMilestone = nextStreakMilestone(current + (reachesHistoryStart ? precedingStreak : 0));
  const { balance, earned_total } = requireReturning(accounts, "ポイント口座");
  const todayCounts = facts.get(today);
  const { missions } = dailyMissionProgress(todayCounts);
  const showReview =
    (todayCounts?.review ?? 0) > 0 ||
    (await selectAccessibleCards(db, caller, { id: reviewCards.id }).limit(1)).length > 0;
  return {
    points: {
      balance,
      earned_total,
      today,
      missions: showReview ? missions : missions.filter(({ id }) => id !== "review"),
      streak: { current, next_milestone: nextMilestone },
      awarded,
      recent: recent.map((row) => ({ ...row, created_at: row.created_at.toISOString() })),
    },
  };
}
