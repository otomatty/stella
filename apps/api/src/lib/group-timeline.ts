import { MAX_REACTIONS_PER_EVENT_PER_USER } from "@stella/shared/groups/reactions";
import type { GroupTimeline, GroupTimelineEvent } from "@stella/shared/groups/types";
import { isRevealOneAtATimeIsland, type SkillMapStage } from "@stella/shared/skill-map/evaluate";
import { STUDY_TZ_OFFSET_MIN, toStudyDate } from "@stella/shared/study/activity";
import { sql } from "drizzle-orm";
import type { Db } from "../db/client.js";
import { groupActivityReactions } from "../db/schema.js";
import { evaluateSkillMapFor } from "../routes/skill-map.js";
import { googleAvatarUrl } from "./auth-users.js";
import { ApiError, type Caller } from "./authz.js";
import { hasReflectionText } from "./group-reflections.js";
import { groupTaskPasses } from "./group-task-passes.js";
import { decodePosition, encodePosition } from "./integration-read.js";
import { groupMemberRole } from "./learner-scope.js";
import { loadSkillMapSource } from "./skill-map-data.js";

const PAGE_SIZE = 30;
type TimelineGroup = GroupTimeline["group"];
type Reaction = GroupTimelineEvent["reactions"][number];

interface EventIdentity {
  kind: GroupTimelineEvent["kind"];
  ref: string;
  profileId: string;
}

interface EventRow extends EventIdentity {
  at: number;
  memberRow: number;
  name: string | null;
  avatarUrl: string | null;
  goalTarget: number | null;
  goalCount: number | null;
  stageId: string | null;
  stageTitle: string | null;
  stageColor: string | null;
  stageThumbnailPath: string | null;
  taskTitle: string | null;
  reflection: string | null;
}

interface Cursor extends Pick<EventIdentity, "kind" | "ref"> {
  at: number;
  memberRow: number;
}

const timelineKinds: ReadonlySet<string> = new Set<GroupTimelineEvent["kind"]>([
  "stage_start",
  "stage_clear",
  "task_pass",
  "ahead",
  "goal_achieved",
]);

function isTimelineKind(value: unknown): value is GroupTimelineEvent["kind"] {
  return typeof value === "string" && timelineKinds.has(value);
}

export function readTimelineCursor(value: string | undefined): Cursor | null {
  if (value === undefined) return null;
  try {
    const raw = decodePosition(value);
    if (
      typeof raw === "object" &&
      raw !== null &&
      Object.keys(raw).length === 4 &&
      "at" in raw &&
      typeof raw.at === "number" &&
      Number.isSafeInteger(raw.at) &&
      "kind" in raw &&
      isTimelineKind(raw.kind) &&
      "ref" in raw &&
      typeof raw.ref === "string" &&
      raw.ref.length > 0 &&
      "memberRow" in raw &&
      typeof raw.memberRow === "number" &&
      Number.isSafeInteger(raw.memberRow) &&
      (raw.kind === "goal_achieved" ? raw.memberRow === 0 : raw.memberRow > 0)
    ) {
      return { at: raw.at, kind: raw.kind, ref: raw.ref, memberRow: raw.memberRow };
    }
    throw new Error();
  } catch {
    throw new ApiError("カーソルが不正です", 400);
  }
}

export async function requireTimelineGroup(db: Db, groupId: string, viewerId: string) {
  const [group] = await db.all<TimelineGroup>(sql`
    select g.id, g.name from groups g
    join group_members mine on mine.group_id = g.id
    where g.id = ${groupId} and g.share_activity = 1 and mine.profile_id = ${viewerId}
  `);
  if (!group) throw new ApiError("Not found", 404);
  return group;
}

/** 修了・受講中・始められる星だけ。段階表示の島はスキルツリーの full に合わせる。 */
export function peerStageVisible(
  stage: SkillMapStage,
  evaluated: ReturnType<typeof evaluateSkillMapFor>,
): boolean {
  const state = evaluated.states.get(stage.id);
  if (state !== "cleared" && state !== "active" && state !== "unlocked") return false;
  if (isRevealOneAtATimeIsland(stage.category)) {
    return evaluated.visibility.get(stage.id) === "full";
  }
  return true;
}

/** 見えるステージの id。管理者は全ステージを見てよいので `null` (公開中のグループのステージすべて)。 */
async function visibleStageIds(db: Db, viewer: Caller): Promise<string[] | null> {
  if (viewer.role === "admin") return null;
  const source = await loadSkillMapSource(db, viewer);
  const evaluated = evaluateSkillMapFor(source);
  return source.stages
    .filter((stage) => peerStageVisible(stage, evaluated))
    .map((stage) => stage.id);
}

function timelineEvents(
  groupId: string,
  viewerId: string,
  visibleIds: string[] | null,
  targetId?: string,
) {
  // 過去を切り捨てずにページ化するため、非公開の節目の集約も DB で行う。
  return sql`
    with shared_group as (
      select g.id from groups g
      join group_members mine on mine.group_id = g.id
      join profiles viewer on viewer.id = mine.profile_id
      where g.id = ${groupId} and g.share_activity = 1 and mine.profile_id = ${viewerId}
        and viewer.disabled = 0 and ${groupMemberRole(sql`viewer.id`)}
    ), members as (
      select p.id, coalesce(m.peer_name, p.display_name) name, p.avatar_url avatarUrl, m.joined_at, m.rowid memberRow
      from shared_group g
      join group_members m on m.group_id = g.id
      join profiles p on p.id = m.profile_id
      where p.disabled = 0 and p.hide_group_activity = 0 and ${groupMemberRole(sql`p.id`)}
        and (m.hidden = 0 or p.id = ${viewerId})
        ${targetId === undefined ? sql`` : sql`and p.id = ${targetId}`}
    ), published_stages as (
      select s.id, s.title, s.color, s.thumbnail_path,
        ${visibleIds === null ? sql`1` : sql`s.id in (select value from json_each(${JSON.stringify(visibleIds)}))`} visible
      from shared_group g
      join group_stages gs on gs.group_id = g.id
      join stages s on s.id = gs.stage_id and s.status = 'published'
    ), enrolled as (
      select m.id profileId, m.joined_at, e.stage_id stageId, s.title stageTitle, s.visible,
        e.enrolled_at, e.completed_at
      from members m
      join enrollments e on e.user_id = m.id
      join published_stages s on s.id = e.stage_id
    ), milestones(kind, ref, profileId, at, stageId, stageTitle, taskTitle, visible) as (
      select 'stage_start', stageId, profileId, enrolled_at, stageId, stageTitle, null, visible
      from enrolled where enrolled_at >= joined_at
      union all
      select 'stage_clear', stageId, profileId, completed_at, stageId, stageTitle, null, visible
      from enrolled where completed_at >= joined_at
      union all
      select 'task_pass', t.id, m.id, tp.passed_at, s.id, s.title, t.title, s.visible
      ${groupTaskPasses}
    ), visible_events(kind, ref, profileId, at, stageId, stageTitle, taskTitle) as (
      select kind, ref, profileId, at, stageId, stageTitle, taskTitle
      from milestones where visible
      union all
      select 'ahead', date(at / 1000.0 + ${STUDY_TZ_OFFSET_MIN * 60}, 'unixepoch') day, profileId,
        max(at), null, null, null
      from milestones where not visible and profileId <> ${viewerId}
      group by profileId, day
    )
  `;
}

async function memberHandle(groupId: string, profileId: string): Promise<string> {
  const input = new TextEncoder().encode(`${groupId}\0${profileId}`);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", input), 0, 12);
  return Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function eventIdentity({ kind, ref, profileId }: EventIdentity) {
  return [kind, profileId, ref] as const;
}

async function eventReactions(db: Db, groupId: string, viewerId: string, events: EventIdentity[]) {
  const summaries = new Map<string, Map<string, Reaction>>();
  if (events.length === 0) return summaries;
  const rows = await db.all<
    EventIdentity & Reaction["reactors"][number] & { emoji: string; fromId: string }
  >(sql`
    select r.kind, r.ref, r.target_profile_id profileId, r.emoji, r.from_profile_id fromId,
      coalesce(m.peer_name, p.display_name) name, p.avatar_url avatarUrl
    from json_each(${JSON.stringify(events.map(eventIdentity))}) requested
    join group_activity_reactions r on r.group_id = ${groupId}
      and r.kind = json_extract(requested.value, '$[0]')
      and r.target_profile_id = json_extract(requested.value, '$[1]')
      and r.ref = json_extract(requested.value, '$[2]')
    join group_members m on m.group_id = r.group_id and m.profile_id = r.from_profile_id
    join profiles p on p.id = m.profile_id and p.disabled = 0
    where ${groupMemberRole(sql`p.id`)} and (m.hidden = 0 or p.id = ${viewerId})
    order by r.created_at, r.rowid
  `);
  for (const row of rows) {
    const identity = JSON.stringify(eventIdentity(row));
    const byEmoji = summaries.get(identity) ?? new Map<string, Reaction>();
    summaries.set(identity, byEmoji);
    const reaction = byEmoji.get(row.emoji) ?? {
      emoji: row.emoji,
      count: 0,
      reactors: [],
      mine: false,
    };
    byEmoji.set(row.emoji, reaction);
    reaction.count++;
    reaction.reactors.push({ name: row.name, avatarUrl: googleAvatarUrl(row.avatarUrl) });
    reaction.mine ||= row.fromId === viewerId;
  }
  return summaries;
}

export async function loadGroupTimeline(
  db: Db,
  viewer: Caller,
  group: TimelineGroup,
  cursor: Cursor | null,
): Promise<GroupTimeline> {
  const ids = await visibleStageIds(db, viewer);
  const after = cursor
    ? sql`where at < ${cursor.at} or (
        at = ${cursor.at} and (kind, ref, memberRow) > (${cursor.kind}, ${cursor.ref}, ${cursor.memberRow})
      )`
    : sql``;
  const rows = await db.all<EventRow>(sql`
    ${timelineEvents(group.id, viewer.id, ids)}
    , all_events as (
      select e.*, m.name, m.avatarUrl, null goalTarget, null goalCount, m.joined_at, m.memberRow
      from visible_events e join members m on m.id = e.profileId
      union all
      select 'goal_achieved', r.week_start, 'group', r.achieved_at, null, null, null,
        null, null, r.target, r.count, null, 0
      from shared_group g join group_weekly_goal_results r on r.group_id = g.id
      where r.achieved_at is not null
    ), page as (
      select * from all_events
      ${after}
      order by at desc, kind, ref, memberRow
      limit ${PAGE_SIZE + 1}
    )
    select e.*, s.color stageColor, s.thumbnail_path stageThumbnailPath,
    case when e.kind = 'task_pass' then (
      select x.explanation from tasks t
      join submissions x on x.task_id = t.id and x.student_id = e.profileId
      where t.id = e.ref and x.share_reflection = 1 and x.reflection_hidden_at is null
        and x.verdict = 'pass'
        and x.submitted_at >= e.joined_at
        and ${hasReflectionText(sql`x.explanation`)}
        and case when json_valid(t.definition)
          then coalesce(json_array_length(t.definition, '$.problems'), 0) = 0 else 0 end
      order by x.submitted_at desc, x.attempt desc, x.id desc limit 1
    ) end reflection
    from page e
    left join published_stages s on s.id = e.stageId and s.visible
    order by at desc, kind, ref, memberRow
  `);
  const page = rows.slice(0, PAGE_SIZE);
  const last = page.at(-1);
  const nextCursor =
    rows.length > PAGE_SIZE && last
      ? encodePosition({
          at: last.at,
          kind: last.kind,
          ref: last.ref,
          memberRow: last.memberRow,
        } satisfies Cursor)
      : null;

  const memberEvents = page.filter((row) => row.kind !== "goal_achieved");
  const reactions = await eventReactions(db, group.id, viewer.id, memberEvents);
  const handles = new Map(
    await Promise.all(
      [...new Set(memberEvents.map((row) => row.profileId))].map(
        async (id) => [id, await memberHandle(group.id, id)] as const,
      ),
    ),
  );
  const events: GroupTimelineEvent[] = page.map((row) => ({
    key: `${row.kind}:${row.kind === "goal_achieved" ? "group" : handles.get(row.profileId)}:${row.ref}`,
    kind: row.kind,
    at: row.at,
    date: toStudyDate(row.at),
    member:
      row.name === null
        ? null
        : {
            name: row.name,
            avatarUrl: googleAvatarUrl(row.avatarUrl),
            isMe: row.profileId === viewer.id,
          },
    goal:
      row.goalTarget === null || row.goalCount === null
        ? null
        : { weekStart: row.ref, target: row.goalTarget, count: row.goalCount },
    stage:
      row.stageId !== null && row.stageTitle !== null
        ? {
            id: row.stageId,
            title: row.stageTitle,
            color: row.stageColor ?? "indigo",
            thumbnailPath: row.stageThumbnailPath,
          }
        : null,
    task: row.taskTitle === null ? null : { id: row.ref, title: row.taskTitle },
    reflection: row.reflection,
    reactions: [...(reactions.get(JSON.stringify(eventIdentity(row)))?.values() ?? [])],
  }));
  return { group, events, nextCursor };
}

export async function updateTimelineReaction(
  db: Db,
  viewer: Caller,
  groupId: string,
  key: string,
  emoji: string,
  remove: boolean,
): Promise<Reaction[]> {
  const match = /^(stage_start|stage_clear|task_pass|ahead):([a-f0-9]{24}):(.+)$/s.exec(key);
  if (!match) throw new ApiError("Not found", 404);
  const [, kind, handle, ref] = match;
  const [members, ids] = await Promise.all([
    db.all<{ id: string }>(
      sql`select profile_id id from group_members where group_id = ${groupId}`,
    ),
    visibleStageIds(db, viewer),
  ]);
  const handles = await Promise.all(
    members.map(async ({ id }) => [await memberHandle(groupId, id), id] as const),
  );
  const profileId = new Map(handles).get(handle);
  if (!profileId) throw new ApiError("Not found", 404);

  const [event] = await db.all<EventIdentity>(sql`
    ${timelineEvents(groupId, viewer.id, ids, profileId)}
    select kind, ref, profileId from visible_events where kind = ${kind} and ref = ${ref} limit 1
  `);
  if (!event) throw new ApiError("Not found", 404);
  if (profileId === viewer.id) throw new ApiError("自分の節目にはスタンプを押せません", 400);

  const ownReactions = sql`group_id = ${groupId} and kind = ${kind} and target_profile_id = ${profileId}
    and ref = ${ref} and from_profile_id = ${viewer.id}`;
  if (remove) {
    await db.run(
      sql`delete from group_activity_reactions where ${ownReactions} and emoji = ${emoji}`,
    );
  } else {
    // 押し済みの確認と追加を同じ batch で行い、成否を後続の集計に依存させない。
    const [existing, inserted] = await db.batch([
      db
        .select({ emoji: groupActivityReactions.emoji })
        .from(groupActivityReactions)
        .where(sql`${ownReactions} and emoji = ${emoji}`),
      db
        .insert(groupActivityReactions)
        .select(sql`
          select ${groupId}, ${kind}, ${profileId}, ${ref}, ${viewer.id}, ${emoji}, ${Date.now()}
          where (select count(*) from group_activity_reactions where ${ownReactions})
            < ${MAX_REACTIONS_PER_EVENT_PER_USER}
        `)
        .onConflictDoNothing()
        .returning({ emoji: groupActivityReactions.emoji }),
    ]);
    if (existing.length === 0 && inserted.length === 0)
      throw new ApiError("1 つの節目に押せるスタンプは 10 種類までです", 409);
  }
  const summaries = await eventReactions(db, groupId, viewer.id, [event]);
  const reactions = summaries.get(JSON.stringify(eventIdentity(event)));
  return [...(reactions?.values() ?? [])];
}

export async function revokeTimelineReflection(
  db: Db,
  viewer: Caller,
  groupId: string,
  key: string,
) {
  const handle = await memberHandle(groupId, viewer.id);
  const prefix = `task_pass:${handle}:`;
  if (!key.startsWith(prefix) || key.length === prefix.length) throw new ApiError("Not found", 404);
  const taskId = key.slice(prefix.length);
  const [submission] = await db.all<{ id: string }>(sql`
    select x.id from group_members m
    join submissions x on x.student_id = m.profile_id
    where m.group_id = ${groupId} and m.profile_id = ${viewer.id} and x.task_id = ${taskId}
    limit 1
  `);
  if (!submission) throw new ApiError("Not found", 404);
  await db.run(sql`
    update submissions set share_reflection = 0
    where student_id = ${viewer.id} and task_id = ${taskId} and share_reflection = 1
  `);
}
