import type {
  AdminGroupWeeklyGoal,
  GroupWeeklyGoalResult,
  LearnerGroupWeeklyGoal,
} from "@stella/shared/groups/types";
import { LEGACY_TENANT_ID } from "@stella/shared/legacy-tenant";
import { addStudyDays, studyDateStartMs, toStudyDate } from "@stella/shared/study/activity";
import { studyWeekStart } from "@stella/shared/study/week";
import { and, eq, isNull, sql, type SQL } from "drizzle-orm";
import type { Db } from "../db/client.js";
import { groupWeeklyGoalResults, groupWeeklyGoals, notifications } from "../db/schema.js";
import { ApiError } from "./authz.js";
import { groupTaskPasses } from "./group-task-passes.js";
import { groupMemberRole } from "./learner-scope.js";

const GROUPS_PER_RUN = 50;
const CRON_INTERVAL_MS = 15 * 60 * 1000;

function weeksAt(now: Date) {
  const current = studyWeekStart(toStudyDate(now));
  return { current, previous: addStudyDays(current, -7) };
}

function effectiveTarget(groupId: SQL, week: string) {
  return sql`(select target from group_weekly_goals
    where group_id = ${groupId} and week_start <= ${week}
    order by week_start desc limit 1)`;
}

function groupPassesInWeek(groupId: string, week: string, projection: SQL) {
  return sql`
    with members as (
      select p.id, m.joined_at
      from group_members m join profiles p on p.id = m.profile_id
      where m.group_id = ${groupId} and m.hidden = 0 and p.disabled = 0 and ${groupMemberRole(sql`p.id`)}
    ), published_stages as (
      select s.id from group_stages gs join stages s on s.id = gs.stage_id
      where gs.group_id = ${groupId} and s.status = 'published'
    )
    select ${projection}
    ${groupTaskPasses}
      and tp.passed_at >= ${studyDateStartMs(week)}
      and tp.passed_at < ${studyDateStartMs(addStudyDays(week, 7))}
  `;
}

type ResultRow = Omit<GroupWeeklyGoalResult, "achieved"> & { achieved: 0 | 1 };

function asResult(row: ResultRow): GroupWeeklyGoalResult {
  return { ...row, achieved: row.achieved === 1 };
}

type CurrentGoalRow = {
  target: number | null;
  count: number;
  achieved: 0 | 1;
  setThisWeek: 0 | 1;
};

function currentGoalQuery(groupId: string, week: string) {
  return sql`
    with goal as (select ${effectiveTarget(sql`${groupId}`, week)} target)
    select goal.target,
      case when goal.target is null then 0
        else (${groupPassesInWeek(groupId, week, sql`count(*)`)})
      end count,
      r.achieved_at is not null achieved,
      exists (select 1 from group_weekly_goals where group_id = ${groupId}
        and week_start = ${week}) setThisWeek
    from goal left join group_weekly_goal_results r
      on r.group_id = ${groupId} and r.week_start = ${week}
  `;
}

function currentGoalAchieved(row: CurrentGoalRow) {
  return row.achieved === 1 || (row.target !== null && row.count >= row.target);
}

async function readCurrentGoal(db: Db, groupId: string, week: string) {
  const [row] = await db.all<CurrentGoalRow>(currentGoalQuery(groupId, week));
  return {
    weekStart: week,
    target: row.target,
    count: row.count,
    achieved: currentGoalAchieved(row),
    setThisWeek: row.setThisWeek === 1,
  };
}

export async function readLearnerWeeklyGoal(
  db: Db,
  groupId: string,
  viewerId: string,
  now = new Date(),
): Promise<LearnerGroupWeeklyGoal> {
  const { current, previous } = weeksAt(now);
  const [row] = await db.all<
    CurrentGoalRow & {
      previousTarget: number | null;
      previousCount: number;
      previousAchieved: 0 | 1;
    }
  >(sql`
    select goal.*, r.target previousTarget, coalesce(r.count, 0) previousCount,
      r.achieved_at is not null previousAchieved
    from groups g
    join group_members m on m.group_id = g.id
    join profiles p on p.id = m.profile_id
    cross join (${currentGoalQuery(groupId, current)}) goal
    left join group_weekly_goal_results r on r.group_id = g.id and r.week_start = ${previous}
    where g.id = ${groupId} and m.profile_id = ${viewerId}
      and (g.share_progress = 1 or g.share_activity = 1)
      and p.disabled = 0 and ${groupMemberRole(sql`p.id`)}
  `);
  if (!row) throw new ApiError("Not found", 404);
  return {
    weekStart: current,
    target: row.target,
    count: row.count,
    achieved: currentGoalAchieved(row),
    previous:
      row.previousTarget === null
        ? null
        : {
            weekStart: previous,
            target: row.previousTarget,
            count: row.previousCount,
            achieved: row.previousAchieved === 1,
          },
  };
}

export async function readAdminWeeklyGoal(
  db: Db,
  groupId: string,
  now = new Date(),
): Promise<AdminGroupWeeklyGoal> {
  const { current } = weeksAt(now);
  const [goal, history] = await Promise.all([
    readCurrentGoal(db, groupId, current),
    db.all<ResultRow>(sql`
      select week_start weekStart, target, count, achieved_at is not null achieved
      from group_weekly_goal_results where group_id = ${groupId} and week_start < ${current}
      order by week_start desc limit 12
    `),
  ]);
  return { ...goal, history: history.map(asResult) };
}

function evaluateCurrentGoal(db: Db, groupId: string, week: string, now: Date) {
  const at = now.getTime();
  const result = groupWeeklyGoalResults;
  const resultKey = and(eq(result.groupId, groupId), eq(result.weekStart, week));

  // changes() は同じ D1 batch 内の直前の UPDATE を指す。達成と通知を一緒に確定する。
  return [
    db
      .insert(result)
      .select(sql`
        with goal as (select ${effectiveTarget(sql`${groupId}`, week)} target)
        select ${groupId}, ${week}, target, (${groupPassesInWeek(groupId, week, sql`count(*)`)}),
          null, null
        from goal where target is not null
      `)
      .onConflictDoUpdate({
        target: [result.groupId, result.weekStart],
        set: { target: sql`excluded.target`, count: sql`excluded.count` },
        setWhere: isNull(result.closedAt),
      }),
    db
      .update(result)
      .set({ achievedAt: now })
      .where(
        and(
          resultKey,
          isNull(result.achievedAt),
          isNull(result.closedAt),
          sql`${result.count} >= ${result.target}`,
        ),
      ),
    db
      .insert(notifications)
      .select(sql`
        select 'group-goal:' || r.group_id || ':' || r.week_start || ':' || p.id,
          p.id, ${LEGACY_TENANT_ID}, 'group_goal_achieved', 'グループの週次目標を達成しました',
          '今週の目標「課題の合格 ' || r.target || ' 件」をグループで達成しました 🎉',
          json_object('group_id', r.group_id, 'week_start', r.week_start), 0, ${at}
        from group_weekly_goal_results r
        join groups g on g.id = r.group_id
        join group_members m on m.group_id = r.group_id
        join profiles p on p.id = m.profile_id
        where r.group_id = ${groupId} and r.week_start = ${week} and changes() = 1
          and (g.share_progress = 1 or g.share_activity = 1)
          and p.disabled = 0 and ${groupMemberRole(sql`p.id`)}
      `)
      .onConflictDoNothing({ target: notifications.id }),
  ] as const;
}

export async function setGroupWeeklyGoal(
  db: Db,
  groupId: string,
  target: number | null,
  setBy: string,
  now = new Date(),
) {
  const { current } = weeksAt(now);
  const save = db
    .insert(groupWeeklyGoals)
    .values({ groupId, weekStart: current, target, setBy, createdAt: now })
    .onConflictDoUpdate({
      target: [groupWeeklyGoals.groupId, groupWeeklyGoals.weekStart],
      set: { target, setBy },
    });
  await db.batch([
    save,
    ...(target === null
      ? [
          db
            .delete(groupWeeklyGoalResults)
            .where(
              and(
                eq(groupWeeklyGoalResults.groupId, groupId),
                eq(groupWeeklyGoalResults.weekStart, current),
                isNull(groupWeeklyGoalResults.achievedAt),
                isNull(groupWeeklyGoalResults.closedAt),
              ),
            ),
        ]
      : evaluateCurrentGoal(db, groupId, current, now)),
  ]);
}

function closePreviousGoal(db: Db, groupId: string, week: string, now: Date) {
  const result = groupWeeklyGoalResults;
  return db
    .insert(result)
    .select(sql`
      with goal as (
        select coalesce(${effectiveTarget(sql`${groupId}`, week)}, r.target) target
        from (select 1) left join group_weekly_goal_results r
          on r.group_id = ${groupId} and r.week_start = ${week}
        where r.closed_at is null
      ), totals as (
        ${groupPassesInWeek(groupId, week, sql`count(*) count, max(tp.passed_at) lastPass`)}
      )
      select ${groupId}, ${week}, goal.target, totals.count,
        case when totals.count >= goal.target then totals.lastPass end, ${now.getTime()}
      from goal cross join totals where goal.target is not null
    `)
    .onConflictDoUpdate({
      target: [result.groupId, result.weekStart],
      set: {
        target: sql`excluded.target`,
        count: sql`excluded.count`,
        closedAt: sql`excluded.closed_at`,
        achievedAt: sql`coalesce(${result.achievedAt}, excluded.achieved_at)`,
      },
      setWhere: isNull(result.closedAt),
    });
}

export async function runGroupWeeklyGoals(db: Db, now = new Date()): Promise<void> {
  const { current, previous } = weeksAt(now);
  const slot = Math.floor(now.getTime() / CRON_INTERVAL_MS);
  const groups = await db.all<{ id: string; evaluate: 0 | 1; close: 0 | 1 }>(sql`
    with pending as (
      select g.id, ${effectiveTarget(sql`g.id`, current)} is not null evaluate,
        r.closed_at is null and
          (r.group_id is not null or ${effectiveTarget(sql`g.id`, previous)} is not null) close
      from groups g left join group_weekly_goal_results r
        on r.group_id = g.id and r.week_start = ${previous}
    ), ordered as (
      select *, row_number() over (order by id) - 1 position, count(*) over () total
      from pending where evaluate or close
    )
    select id, evaluate, close from ordered
    where cast(position / ${GROUPS_PER_RUN} as integer) =
      ${slot} % cast((total + ${GROUPS_PER_RUN - 1}) / ${GROUPS_PER_RUN} as integer)
    order by position
  `);
  // 50 件を超える場合は、15 分ごとに評価するページを変える。
  // 達成と通知を隣り合う文で確定し、先週の締めも同じ batch に入れる。
  const [first, ...rest] = groups.flatMap((group) => [
    ...(group.evaluate ? evaluateCurrentGoal(db, group.id, current, now) : []),
    ...(group.close ? [closePreviousGoal(db, group.id, previous, now)] : []),
  ]);
  if (first) await db.batch([first, ...rest]);
}
