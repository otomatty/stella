import {
  addStudyDays,
  buildStudySeries,
  type StudyActivityDay,
  studyDateWeekday,
  studyDayLevel,
} from "@stella/shared/study/activity";
import type { AdminUserActivityHours } from "@/lib/admin-users-api";

export const WEEKDAYS = ["月", "火", "水", "木", "金", "土", "日"];
export const HEAT_LEVELS = ["bg-muted", "bg-brand/30", "bg-brand/50", "bg-brand/75", "bg-brand"];

// API の days.length（詳細の active_days_28）は東京の今日を含む直前28日間の学習日数。
// 図は3週前の月曜から今週の日曜までの28マスを並べ、図の範囲内の学習日だけを数える。
export function studyCalendar(days: readonly StudyActivityDay[], today: string) {
  const weekday = (studyDateWeekday(today) + 6) % 7;
  const sunday = addStudyDays(today, 6 - weekday);
  return buildStudySeries(days, sunday, 28).map((day) => ({
    date: day.date,
    level: day.date > today ? 0 : studyDayLevel(day),
    today: day.date === today,
    future: day.date > today,
  }));
}

export function activityHoursSummary({
  hour_totals,
  weekday_totals,
  midnight_days,
  weeks,
}: Pick<AdminUserActivityHours, "hour_totals" | "weekday_totals" | "midnight_days" | "weeks">) {
  // 連続する最大3時間のうち合計が最大の範囲。同点なら短い範囲を優先する。
  let best = { start: 0, length: 0, score: 0 };
  for (let length = 1; length <= 3; length++) {
    for (let start = 0; start < 24; start++) {
      let score = 0;
      for (let i = 0; i < length; i++) score += hour_totals[(start + i) % 24] ?? 0;
      if (score > best.score) best = { start, length, score };
    }
  }

  const end = best.start + best.length;
  const peak =
    best.length === 0
      ? "学習の記録なし"
      : best.length === 1
        ? `${best.start}時台`
        : `${best.start}〜${end > 24 ? `翌${end - 24}` : end}時`;
  const total = weekday_totals.reduce((sum, score) => sum + score, 0);
  const weekendShare = total ? ((weekday_totals[5] ?? 0) + (weekday_totals[6] ?? 0)) / total : 0;
  return {
    peak,
    weekend:
      total === 0
        ? "—"
        : weekendShare < 0.1
          ? "ほとんどなし"
          : `全体の ${Math.round(weekendShare * 100)}%`,
    midnight: `${weeks}週で ${midnight_days}日`,
  };
}
