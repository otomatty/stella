import { addStudyDays, studyDateWeekday } from "@stella/shared/study/activity";

const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

export function formatWeekDate(date: string): string {
  const [, month, day] = date.split("-");
  return `${Number(month)}月${Number(day)}日 (${weekdays[studyDateWeekday(date)]})`;
}

export function formatGoalWeek(weekStart: string): string {
  return `${formatWeekDate(weekStart)} 〜 ${formatWeekDate(addStudyDays(weekStart, 6))}`;
}

export function goalProgressPercent(count: number, target: number): number {
  return Math.min(100, (count / target) * 100);
}

export function isWeeklyGoalTarget(target: number): boolean {
  return Number.isInteger(target) && target >= 1 && target <= 1000;
}
