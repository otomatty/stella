import type { GroupTimeline, GroupTimelineEvent } from "@stella/shared/groups/types";
import { addStudyDays, toStudyDate } from "@stella/shared/study/activity";
import { stripSharedTitlePrefix } from "./group-peers";

export type TimelineItem = [GroupTimelineEvent, ...GroupTimelineEvent[]];

export function applyTimelinePage(
  previous: GroupTimeline | null,
  page: GroupTimeline,
  cursor?: string,
): GroupTimeline {
  if (!cursor || !previous) return page;

  const loaded = new Set(previous.events.map((event) => event.key));
  return {
    ...page,
    events: [...previous.events, ...page.events.filter((event) => !loaded.has(event.key))],
  };
}

export function timelineEventText(
  { kind, member, goal }: GroupTimelineEvent,
  taskCount = 1,
): { name: string | null; action: string; count?: string; detail?: string | null } {
  const name = member?.name ?? null;
  switch (kind) {
    case "goal_achieved":
      return {
        name: null,
        action: "グループで週の目標を達成しました",
        detail: goal && `課題の合格 ${goal.target} 件 (${monthAndDay(goal.weekStart)}からの週)`,
      };
    case "stage_start":
      return { name, action: "さんがステージを始めました" };
    case "task_pass":
      return taskCount > 1
        ? { name, action: "さんが課題に ", count: `${taskCount} 件` }
        : { name, action: "さんが課題に合格しました" };
    case "stage_clear":
      return { name, action: "さんがステージを修了しました" };
    case "ahead":
      return { name, action: "さんが先に進んでいます" };
  }
}

export function timelineStageLabels(events: readonly GroupTimelineEvent[]): Map<string, string> {
  const stages = new Map<string, string>();
  for (const { stage } of events) {
    if (stage && !stages.has(stage.id)) stages.set(stage.id, stage.title);
  }
  const titles = [...new Set(stages.values())];
  const labels = stripSharedTitlePrefix(titles);
  const byTitle = new Map(titles.map((title, index) => [title, labels[index] ?? title]));
  return new Map([...stages].map(([id, title]) => [id, byTitle.get(title) ?? title]));
}

export function timelineTaskLabel(
  { task }: GroupTimelineEvent,
  stageTitle: string | undefined,
  includeStage: boolean,
) {
  const taskTitle = task?.title ?? "課題";
  const chapterTask = taskTitle.match(/^(\d+章)\s+(q\d+)(?:\s|$)/u);
  const chapter = stageTitle?.match(/^\d+章(?:\s|$)/u)?.[0]?.trim();
  if (chapterTask && chapterTask[1] === chapter) {
    return includeStage ? `${chapter} · ${chapterTask[2]}` : chapterTask[2];
  }
  return includeStage && stageTitle ? `${stageTitle} · ${taskTitle}` : taskTitle;
}

function monthAndDay(date: string): string {
  const [, month, day] = date.split("-");
  return `${Number(month)}月${Number(day)}日`;
}

export function timelineDateHeading(date: string, now: Date | number): string {
  const today = toStudyDate(now);
  if (date === today) return "今日";
  if (date === addStudyDays(today, -1)) return "昨日";
  return monthAndDay(date);
}

const clockTime = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const fullTime = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  dateStyle: "long",
  timeStyle: "long",
});

export function timelineTime(at: number, now: number) {
  const date = toStudyDate(at);
  const minutes = Math.max(0, Math.floor((now - at) / 60_000));
  const heading = timelineDateHeading(date, now);
  let label = heading;
  if (minutes < 60) label = `${minutes}分前`;
  else if (heading === "今日") label = `${Math.floor(minutes / 60)}時間前`;
  else if (heading === "昨日") label = `昨日 ${clockTime.format(at)}`;
  return { dateTime: new Date(at).toISOString(), label, title: fullTime.format(at) };
}

function taskPassGroupKey(event: GroupTimelineEvent) {
  if (event.kind !== "task_pass" || event.reflection !== null || !event.stage || !event.member) {
    return null;
  }
  // API の key に含まれるグループ内のハンドルで、同じ表示名の別メンバーを区別する。
  const [, memberHandle] = event.key.split(":", 2);
  return memberHandle ? JSON.stringify([memberHandle, event.date, event.stage.id]) : null;
}

export function groupTimelineItems(events: readonly GroupTimelineEvent[]): TimelineItem[] {
  const items: TimelineItem[] = [];
  for (const event of events) {
    const previous = items.at(-1);
    const key = taskPassGroupKey(event);
    if (previous && key !== null && key === taskPassGroupKey(previous[0])) previous.push(event);
    else items.push([event]);
  }
  return items;
}

export function groupTimelineByDate(items: readonly TimelineItem[]) {
  const days = new Map<string, TimelineItem[]>();
  for (const item of items) {
    const { date } = item[0];
    const rows = days.get(date) ?? [];
    rows.push(item);
    days.set(date, rows);
  }
  return [...days.entries()].sort(([a], [b]) => b.localeCompare(a));
}

export function summarizeTimelineReactions(events: readonly GroupTimelineEvent[]) {
  type Summary = Pick<GroupTimelineEvent["reactions"][number], "emoji" | "count" | "mine">;
  const summaries = new Map<string, Summary>();
  for (const event of events) {
    for (const { emoji, count, mine } of event.reactions) {
      const previous = summaries.get(emoji);
      summaries.set(emoji, {
        emoji,
        count: (previous?.count ?? 0) + count,
        mine: (previous?.mine ?? false) || mine,
      });
    }
  }
  return [...summaries.values()];
}
