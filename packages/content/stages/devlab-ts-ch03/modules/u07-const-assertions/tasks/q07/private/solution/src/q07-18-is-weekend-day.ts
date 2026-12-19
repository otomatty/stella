// 問18 定数 WEEKEND を ["土", "日"] として as const で宣言して export し、isWeekendDay(day: string) を書く。WEEKEND のどれかなら true
//     例: isWeekendDay("日") → true
// 引数と戻り値に型注釈を付ける。

export const WEEKEND = ["土", "日"] as const;

export function isWeekendDay(day: string): boolean {
  return WEEKEND.some((d) => d === day);
}

export function weekSummary(days: readonly (string | null)[]): {
  weekend: number;
  work: number;
  unknown: number;
} {
  let weekend = 0;
  let work = 0;
  let unknown = 0;
  for (const day of days) {
    const d = day?.trim() ?? "";
    if (isWeekendDay(d)) {
      weekend++;
    } else if (d.length === 1 && "月火水木金".includes(d)) {
      work++;
    } else {
      unknown++;
    }
  }
  return { weekend, work, unknown };
}
