import { isGroupReactionEmoji } from "@stella/shared/groups/reactions";
import type { GroupPeerProgress, LearnerGroup } from "@stella/shared/groups/types";
import { stageProgressPercent } from "@stella/shared/progress/stage-progress";
import { parentSlugOf, type SkillMapStage } from "@stella/shared/skill-map/evaluate";
import { sql } from "drizzle-orm";
import { Hono } from "hono";
import type { Db } from "../db/client.js";
import type { Env } from "../env.js";
import { googleAvatarUrl } from "../lib/auth-users.js";
import { ApiError, canStudyAsLearner, errorResponse, getCaller } from "../lib/authz.js";
import { chunk, D1_MAX_BOUND_PARAMS } from "../lib/enrollment-bulk.js";
import {
  loadGroupTimeline,
  peerStageVisible,
  readTimelineCursor,
  requireTimelineGroup,
  revokeTimelineReflection,
  updateTimelineReaction,
} from "../lib/group-timeline.js";
import { readLearnerWeeklyGoal } from "../lib/group-weekly-goals.js";
import { groupMemberRole } from "../lib/learner-scope.js";
import {
  isProblemTaskOverviewLesson,
  loadCompletedProblemSteps,
  problemTaskOverviewTasks,
} from "../lib/lesson-progress-write.js";
import { loadSkillMapSource } from "../lib/skill-map-data.js";
import { hasOnlyManualTaskPass } from "../lib/task-pass-source.js";
import { evaluateSkillMapFor } from "./skill-map.js";

export const groupsRoute = new Hono<{ Bindings: Env }>();
groupsRoute.onError((err, c) => errorResponse(c, err));
groupsRoute.use("/api/groups/*", async (c, next) => {
  c.header("Cache-Control", "no-store");
  await next();
});

groupsRoute.get("/api/groups/mine", async (c) => {
  const { caller, db } = await getCaller(c);
  if (!canStudyAsLearner(caller.role)) throw new ApiError("権限がありません", 403);
  const rows = await db.all<
    Omit<LearnerGroup, "shareProgress" | "shareActivity"> & {
      shareProgress: 0 | 1;
      shareActivity: 0 | 1;
    }
  >(sql`
    select g.id, g.name, count(p.id) memberCount,
      g.share_progress shareProgress, g.share_activity shareActivity
    from group_members mine
    join groups g on g.id = mine.group_id
    join group_members m on m.group_id = g.id
    join profiles p on p.id = m.profile_id
    where mine.profile_id = ${caller.id} and (g.share_progress = 1 or g.share_activity = 1)
      and p.disabled = 0 and ${groupMemberRole(sql`p.id`)}
      and (m.hidden = 0 or p.id = mine.profile_id)
    group by g.id
    order by g.name, g.id
  `);
  return c.json({
    groups: rows.map(
      (row): LearnerGroup => ({
        ...row,
        shareProgress: row.shareProgress === 1,
        shareActivity: row.shareActivity === 1,
      }),
    ),
  });
});

type PeerRecent = GroupPeerProgress["members"][number]["recent"];

interface PeerProgressRow {
  groupId: string;
  groupName: string;
  profileId: string;
  peerName: string;
  avatarUrl: string | null;
  stageId: string | null;
  lessonsTotal: number;
  lessonsDone: number;
  tasksTotal: number;
  tasksPassed: number;
  completedAt: number | null;
  shareActivity: 0 | 1;
  sharesRecent: 0 | 1;
  recentLessons: number;
  recentProblems: number;
  recentTasks: number;
  enrolled: 0 | 1;
}

interface StageActivity {
  percent: number;
  percentDayAgo: number;
  cleared: boolean;
  started: boolean;
}

type OrderableStage = Pick<SkillMapStage, "id" | "slug" | "title" | "parent" | "prerequisites">;

/** 管理者が見る、公開中のステージすべて (本人のスキルツリーの評価に左右されない)。 */
async function loadAllPublishedStages(db: Db): Promise<OrderableStage[]> {
  const rows = await db.all<{
    id: string;
    slug: string;
    title: string;
    parent: string | null;
    prerequisites: string | null;
  }>(sql`select id, slug, title, parent, prerequisites from stages where status = 'published'`);
  return rows.map((row) => {
    let prerequisites: string[] = [];
    try {
      const parsed: unknown = JSON.parse(row.prerequisites ?? "[]");
      if (Array.isArray(parsed)) prerequisites = parsed.filter((v) => typeof v === "string");
    } catch {
      // 壊れた前提は無いものとして並べる。
    }
    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      prerequisites,
      ...(row.parent === null ? {} : { parent: row.parent }),
    };
  });
}

/** 見えるステージを、親が先・同じ段は題名順に並べる。 */
function orderVisibleStages(stages: OrderableStage[]): { id: string; title: string }[] {
  const bySlug = new Map(stages.map((stage) => [stage.slug, stage]));
  const depth = new Map<string, number>();
  const visiting = new Set<string>();
  const depthOf = (stage: OrderableStage): number => {
    const known = depth.get(stage.id);
    if (known !== undefined) return known;
    if (visiting.has(stage.id)) return 0;
    visiting.add(stage.id);
    const parentSlug = parentSlugOf(stage);
    const parent = parentSlug === undefined ? undefined : bySlug.get(parentSlug);
    const value = parent ? depthOf(parent) + 1 : 0;
    visiting.delete(stage.id);
    depth.set(stage.id, value);
    return value;
  };
  for (const stage of stages) depthOf(stage);
  return [...stages]
    .sort((a, b) => {
      const byDepth = (depth.get(a.id) ?? 0) - (depth.get(b.id) ?? 0);
      if (byDepth !== 0) return byDepth;
      const byTitle = a.title.localeCompare(b.title, "ja");
      if (byTitle !== 0) return byTitle;
      return a.id.localeCompare(b.id);
    })
    .map((stage) => ({ id: stage.id, title: stage.title }));
}

/** 問題のレッスンは提出が正本。所属と公開ステージの範囲は呼び出し側の行に残っている。 */
async function addCompletedProblemLessons(
  db: Db,
  rows: PeerProgressRow[],
  dayAgo: number,
  now: number,
): Promise<void> {
  const peerIds = [...new Set(rows.map((row) => row.profileId))];
  const stageIds = [...new Set(rows.flatMap((row) => (row.stageId === null ? [] : [row.stageId])))];
  if (peerIds.length === 0 || stageIds.length === 0) return;
  const problemLessons = await db.all<{ lessonId: string; stageId: string }>(sql`
    select l.id lessonId, u.stage_id stageId
    from sections u
    join lessons l on l.section_id = u.id
    where l.problem_id is not null
      and u.stage_id in (select value from json_each(${JSON.stringify(stageIds)}))
  `);
  if (problemLessons.length === 0) return;
  const stageByLesson = new Map(problemLessons.map((lesson) => [lesson.lessonId, lesson.stageId]));
  const lessonIds = [...stageByLesson.keys()];
  const done = new Map<string, Set<string>>();
  const recent = new Map<string, Set<string>>();
  const sharingPeerIds = new Set(
    rows.filter((row) => row.sharesRecent).map((row) => row.profileId),
  );
  for (const ids of chunk(peerIds, D1_MAX_BOUND_PARAMS - 10)) {
    for (const step of await loadCompletedProblemSteps(db, ids, lessonIds)) {
      const stageId = stageByLesson.get(step.lessonId);
      if (!stageId) continue;
      const key = `${step.userId}\0${stageId}`;
      const lessons = done.get(key) ?? new Set<string>();
      lessons.add(step.lessonId);
      done.set(key, lessons);
      if (
        sharingPeerIds.has(step.userId) &&
        step.source === "tests" &&
        step.firstPassedAt >= dayAgo &&
        step.firstPassedAt <= now
      ) {
        const recentLessons = recent.get(key) ?? new Set<string>();
        recentLessons.add(step.lessonId);
        recent.set(key, recentLessons);
      }
    }
  }
  for (const row of rows) {
    if (row.stageId === null) continue;
    const key = `${row.profileId}\0${row.stageId}`;
    row.lessonsDone += done.get(key)?.size ?? 0;
    row.recentProblems = recent.get(key)?.size ?? 0;
  }
}

function buildPeerProgress(
  rows: PeerProgressRow[],
  callerId: string,
  visible: { id: string; title: string }[],
  hiddenIds: ReadonlySet<string>,
  dayAgo: number,
): GroupPeerProgress {
  const first = rows[0];
  if (!first) throw new ApiError("Not found", 404);
  const members = new Map<
    string,
    {
      name: string;
      avatarUrl: string | null;
      isMe: boolean;
      recent: PeerRecent;
      activity: Map<string, StageActivity>;
    }
  >();
  for (const row of rows) {
    let member = members.get(row.profileId);
    if (!member) {
      member = {
        name: row.peerName,
        avatarUrl: googleAvatarUrl(row.avatarUrl),
        isMe: row.profileId === callerId,
        recent: row.sharesRecent ? { lessons: 0, problems: 0, tasks: 0 } : null,
        activity: new Map(),
      };
      members.set(row.profileId, member);
    }
    if (row.stageId === null) continue;
    const cleared = row.completedAt !== null;
    const percent = stageProgressPercent({ ...row, completed: cleared });
    let percentDayAgo = percent;
    if (member.recent) {
      member.recent.lessons += row.recentLessons;
      member.recent.problems += row.recentProblems;
      member.recent.tasks += row.recentTasks;
    }
    if (member.recent && !hiddenIds.has(row.stageId)) {
      percentDayAgo = stageProgressPercent({
        ...row,
        completed: row.completedAt !== null && row.completedAt < dayAgo,
        lessonsDone: Math.max(0, row.lessonsDone - row.recentLessons - row.recentProblems),
        tasksPassed: Math.max(0, row.tasksPassed - row.recentTasks),
      });
    }
    member.activity.set(row.stageId, {
      percent,
      percentDayAgo,
      cleared,
      started: row.enrolled === 1 || row.lessonsDone > 0 || row.tasksPassed > 0,
    });
  }
  return {
    group: { id: first.groupId, name: first.groupName },
    hasHiddenStages: hiddenIds.size > 0,
    showsRecent: first.shareActivity === 1,
    stages: visible,
    members: [...members.values()].map((member) => ({
      name: member.name,
      avatarUrl: member.avatarUrl,
      isMe: member.isMe,
      recent: member.recent,
      ahead: !member.isMe && [...hiddenIds].some((id) => member.activity.get(id)?.started === true),
      stages: visible.map((stage) => {
        const activity = member.activity.get(stage.id);
        return {
          id: stage.id,
          percent: activity?.percent ?? 0,
          percentDayAgo: activity?.percentDayAgo ?? 0,
          cleared: activity?.cleared ?? false,
        };
      }),
    })),
  };
}

groupsRoute.get("/api/groups/:id/peers", async (c) => {
  const now = Date.now();
  const dayAgo = now - 24 * 60 * 60 * 1000;
  const { caller, db } = await getCaller(c);
  if (!canStudyAsLearner(caller.role)) throw new ApiError("権限がありません", 403);

  // 管理者は全ステージを見てよいので、スキルツリーの評価で絞らない。
  let visibleCandidates: OrderableStage[];
  if (caller.role === "admin") {
    visibleCandidates = await loadAllPublishedStages(db);
  } else {
    const source = await loadSkillMapSource(db, caller);
    const evaluated = evaluateSkillMapFor(source);
    visibleCandidates = source.stages.filter((stage) => peerStageVisible(stage, evaluated));
  }
  const countsAsTaskActivity = sql`not ${hasOnlyManualTaskPass(sql`tp.user_id`, sql`tp.task_id`)}`;

  // 公開・所属の確認と進捗の読み取りを同じ文にまとめる。
  // CMS のステージ詳細と同じく、対象セクション内の全レッスンを数える。
  // 課題は taskCountsForUser と同じ有効な通常課題・合格状態を数える。
  const rows = await db.all<PeerProgressRow>(sql`
    with shared_group as (
      select g.id, g.name, g.share_activity from groups g
      join group_members mine on mine.group_id = g.id
      where g.id = ${c.req.param("id")} and g.share_progress = 1 and mine.profile_id = ${caller.id}
    ), peers as (
      select p.id, coalesce(m.peer_name, p.display_name) name, p.avatar_url,
        g.share_activity = 1 and (p.id = ${caller.id} or p.hide_group_activity = 0) shares_recent
      from shared_group g
      join group_members m on m.group_id = g.id
      join profiles p on p.id = m.profile_id
      where p.disabled = 0 and ${groupMemberRole(sql`p.id`)}
        and (m.hidden = 0 or p.id = ${caller.id})
      order by name, p.id
      limit 200
    ), published_stages as (
      select s.id from shared_group g
      join group_stages gs on gs.group_id = g.id
      join stages s on s.id = gs.stage_id
      where s.status = 'published'
    ), recent_window as (
      select ${dayAgo} start, ${now} end
    ), stage_lessons as (
      select l.id, u.stage_id from published_stages s
      join sections u on u.stage_id = s.id
      join lessons l on l.section_id = u.id
    ), stage_tasks as (
      select t.id, u.stage_id from published_stages s
      join sections u on u.stage_id = s.id
      join tasks t on t.section_id = u.id
      where t.active = 1 and t.variant_of is null
    ), lesson_totals as (
      select stage_id, count(*) total from stage_lessons group by stage_id
    ), task_totals as (
      select stage_id, count(*) total from stage_tasks group by stage_id
    ), completed_lessons as (
      select p.id profile_id, l.stage_id, l.id lesson_id, lp.completed_at from peers p
      join lesson_progress lp on lp.user_id = p.id and lp.completed = 1
      join stage_lessons l on l.id = lp.lesson_id
      join lessons lesson on lesson.id = l.id and lesson.problem_id is null
      where not ${isProblemTaskOverviewLesson(sql`l.id`)}
      union all
      select p.id, l.stage_id, l.id,
        case when count(*) filter (where tp.passed_at is null and ${countsAsTaskActivity}) = 0
          then min(tp.passed_at) filter (where ${countsAsTaskActivity}) end
      from peers p
      join task_progress tp on tp.user_id = p.id and tp.status in ('passed', 'ai-passed')
      join (${problemTaskOverviewTasks}) t on t.id = tp.task_id
      join stage_lessons l on l.id = t.lesson_id
      group by p.id, l.stage_id, l.id
    ), lesson_counts as (
      select l.profile_id, l.stage_id, count(*) done,
        sum(case when p.shares_recent
          and l.completed_at between rw.start and rw.end then 1 else 0 end) recent
      from completed_lessons l
      join peers p on p.id = l.profile_id
      cross join recent_window rw
      group by l.profile_id, l.stage_id
    ), task_counts as (
      select p.id profile_id, t.stage_id, count(*) passed,
        sum(case when p.shares_recent
          and tp.passed_at between rw.start and rw.end
          and ${countsAsTaskActivity} then 1 else 0 end) recent
      from peers p
      join task_progress tp on tp.user_id = p.id and tp.status in ('passed', 'ai-passed')
      join stage_tasks t on t.id = tp.task_id
      cross join recent_window rw
      group by p.id, t.stage_id
    )
    select g.id groupId, g.name groupName, p.id profileId, p.name peerName,
      p.avatar_url avatarUrl, s.id stageId,
      coalesce(lt.total, 0) lessonsTotal, coalesce(lc.done, 0) lessonsDone,
      coalesce(tt.total, 0) tasksTotal, coalesce(tc.passed, 0) tasksPassed,
      e.completed_at completedAt, g.share_activity shareActivity, p.shares_recent sharesRecent,
      coalesce(lc.recent, 0) recentLessons, coalesce(tc.recent, 0) recentTasks, 0 recentProblems,
      e.id is not null enrolled
    from shared_group g cross join peers p
    left join published_stages s on true
    left join lesson_totals lt on lt.stage_id = s.id
    left join task_totals tt on tt.stage_id = s.id
    left join lesson_counts lc on lc.stage_id = s.id and lc.profile_id = p.id
    left join task_counts tc on tc.stage_id = s.id and tc.profile_id = p.id
    left join enrollments e on e.stage_id = s.id and e.user_id = p.id
    order by p.name, p.id, s.id
  `);
  const first = rows[0];
  if (!first) throw new ApiError("Not found", 404);
  const publishedIds = new Set(rows.flatMap((row) => (row.stageId === null ? [] : [row.stageId])));
  const visible = orderVisibleStages(
    visibleCandidates.filter((stage) => publishedIds.has(stage.id)),
  );
  const visibleIds = new Set(visible.map((stage) => stage.id));
  const hiddenIds = new Set([...publishedIds].filter((id) => !visibleIds.has(id)));
  await addCompletedProblemLessons(db, rows, dayAgo, now);
  return c.json(buildPeerProgress(rows, caller.id, visible, hiddenIds, dayAgo));
});

groupsRoute.get("/api/groups/:id/weekly-goal", async (c) => {
  const { caller, db } = await getCaller(c);
  return c.json(await readLearnerWeeklyGoal(db, c.req.param("id"), caller.id));
});

groupsRoute.get("/api/groups/:id/timeline", async (c) => {
  const { caller, db } = await getCaller(c);
  if (!canStudyAsLearner(caller.role)) throw new ApiError("権限がありません", 403);
  const group = await requireTimelineGroup(db, c.req.param("id"), caller.id);
  return c.json(
    await loadGroupTimeline(db, caller, group, readTimelineCursor(c.req.query("cursor"))),
  );
});

groupsRoute.on(["POST", "DELETE"], "/api/groups/:id/timeline/reactions", async (c) => {
  const { caller, db } = await getCaller(c);
  if (!canStudyAsLearner(caller.role)) throw new ApiError("権限がありません", 403);
  const group = await requireTimelineGroup(db, c.req.param("id"), caller.id);
  const remove = c.req.method === "DELETE";
  const query = c.req.query();
  const input: unknown =
    remove && ("key" in query || "emoji" in query) ? query : await c.req.json().catch(() => null);
  if (
    typeof input !== "object" ||
    input === null ||
    !("emoji" in input) ||
    !isGroupReactionEmoji(input.emoji)
  )
    throw new ApiError("絵文字を一覧から選んでください", 400);
  if (!("key" in input) || typeof input.key !== "string") throw new ApiError("Not found", 404);
  const reactions = await updateTimelineReaction(
    db,
    caller,
    group.id,
    input.key,
    input.emoji,
    remove,
  );
  return c.json({ reactions });
});

groupsRoute.delete("/api/groups/:id/timeline/reflection", async (c) => {
  const { caller, db } = await getCaller(c);
  if (!canStudyAsLearner(caller.role)) throw new ApiError("権限がありません", 403);
  const query = c.req.query();
  const input: unknown = "key" in query ? query : await c.req.json().catch(() => null);
  if (
    typeof input !== "object" ||
    input === null ||
    !("key" in input) ||
    typeof input.key !== "string"
  )
    throw new ApiError("Not found", 404);

  await revokeTimelineReflection(db, caller, c.req.param("id"), input.key);
  return c.json({ ok: true });
});
