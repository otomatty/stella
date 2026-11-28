import type { GroupTimeline, GroupTimelineEvent } from "@stella/shared/groups/types";
import { addStudyDays, toStudyDate } from "@stella/shared/study/activity";
import { formatWeekDate } from "./group-weekly-goal";

export function mergeTimelineFirstPage(
  previous: GroupTimeline | null,
  firstPage: GroupTimeline,
  hasLoadedMore: boolean,
): GroupTimeline {
  if (!previous || !hasLoadedMore) return firstPage;

  const loadedKeys = new Set(previous.events.map((event) => event.key));
  const refreshedEvents = new Map(firstPage.events.map((event) => [event.key, event]));
  return {
    ...firstPage,
    events: [
      ...firstPage.events.filter((event) => !loadedKeys.has(event.key)),
      ...previous.events.map((event) => refreshedEvents.get(event.key) ?? event),
    ],
    nextCursor: previous.nextCursor,
  };
}

export function timelineEventText({ member, kind, goal, stage, task }: GroupTimelineEvent): string {
  if (kind === "goal_achieved" && goal) {
    return `グループで ${formatWeekDate(goal.weekStart)} からの週の目標「課題の合格 ${goal.target} 件」を達成しました 🎉`;
  }
  if (kind === "goal_achieved" || member === null) return "グループの週次目標を達成しました 🎉";
  const subject = `${member.name}さん${member.isMe ? " (あなた) " : ""}が`;
  switch (kind) {
    case "stage_start":
      return `${subject}「${stage?.title ?? "ステージ"}」を始めました`;
    case "task_pass":
      return `${subject}「${stage?.title ?? "ステージ"}」の課題「${task?.title ?? "課題"}」に合格しました`;
    case "stage_clear":
      return `${subject}「${stage?.title ?? "ステージ"}」を修了しました 🎉`;
    case "ahead":
      return `${subject}先に進んでいます`;
  }
}

export function timelineDateHeading(date: string, now: Date | number): string {
  const today = toStudyDate(now);
  if (date === today) return "今日";
  if (date === addStudyDays(today, -1)) return "昨日";
  const [, month, day] = date.split("-");
  return `${Number(month)}月${Number(day)}日`;
}

export function groupTimelineByDate(events: readonly GroupTimelineEvent[]) {
  const days = new Map<string, GroupTimelineEvent[]>();
  for (const event of events) {
    const rows = days.get(event.date) ?? [];
    rows.push(event);
    days.set(event.date, rows);
  }
  return [...days.entries()].sort(([a], [b]) => b.localeCompare(a));
}
