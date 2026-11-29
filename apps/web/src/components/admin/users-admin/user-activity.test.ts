import { toStudyDate } from "@stella/shared/study/activity";
import { describe, expect, it } from "vitest";
import { activityHoursSummary, studyCalendar } from "./user-activity";

describe("studyCalendar", () => {
  it("3週前の月曜から今週の日曜まで28マスを並べ、東京の今日と未来を区別する", () => {
    // UTC では日曜だが東京では月曜。
    const today = toStudyDate(Date.parse("2026-11-22T15:00:00Z"));
    const cells = studyCalendar(
      [
        { date: "2026-11-22", watched_sec: 1510, completed_lessons: 2 },
        { date: "2026-11-23", watched_sec: 0, completed_lessons: 0, events: 1 },
        { date: "2026-11-24", watched_sec: 1, completed_lessons: 0 },
      ],
      today,
    );
    expect(cells).toHaveLength(28);
    expect(cells[0]).toEqual({ date: "2026-11-02", level: 0, today: false, future: false });
    expect(cells[20]).toEqual({ date: "2026-11-22", level: 4, today: false, future: false });
    expect(cells[21]).toEqual({ date: "2026-11-23", level: 1, today: true, future: false });
    expect(cells.filter((cell) => cell.future)).toHaveLength(6);
    expect(cells[22]?.level).toBe(0);
    expect(cells.at(-1)?.date).toBe("2026-11-29");
  });

  it("日曜は最終マスが今日で未来のマスはない", () => {
    const cells = studyCalendar([], "2026-11-29");
    expect(cells.at(-1)).toEqual({ date: "2026-11-29", level: 0, today: true, future: false });
    expect(cells.some((cell) => cell.future)).toBe(false);
  });
});

describe("activityHoursSummary", () => {
  const summarize = (hours: Record<number, number>, weekend: number, midnight_days = 0) =>
    activityHoursSummary({
      hour_totals: Array.from({ length: 24 }, (_, hour) => hours[hour] ?? 0),
      weekday_totals: [12, 12, 15, 0, 0, weekend, 0],
      weeks: 12,
      midnight_days,
    });

  it("合計が最大の連続する時間帯を取り、週末が少ないときはそう示す", () => {
    expect(summarize({ 12: 11, 21: 8, 22: 9, 23: 5 }, 2, 6)).toEqual({
      peak: "21〜24時",
      weekend: "ほとんどなし",
      midnight: "12週で 6日",
    });
  });

  it("深夜をまたぐ時間帯をつなげ、週末の割合を出す", () => {
    expect(summarize({ 23: 14, 0: 10, 1: 2 }, 13)).toMatchObject({
      peak: "23〜翌2時",
      weekend: "全体の 25%",
    });
  });

  it("1時間だけ学んだ場合は範囲を広げない", () => {
    expect(summarize({ 4: 4 }, 0).peak).toBe("4時台");
  });

  it("空の集計は時間帯と週末の割合を表示しない", () => {
    expect(
      activityHoursSummary({
        hour_totals: Array<number>(24).fill(0),
        weekday_totals: Array<number>(7).fill(0),
        weeks: 4,
        midnight_days: 0,
      }),
    ).toEqual({ peak: "学習の記録なし", weekend: "—", midnight: "4週で 0日" });
  });
});
