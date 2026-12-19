// 問18 year 年 month 月（1〜12）の日数を返す
//     例: daysInMonth(2028, 2) → 29
// 引数と戻り値に型注釈を付けます。
// Date では月を 0〜11（1月が 0）で数えます。

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function workdays(
  year: number,
  month: number,
  closed: ReadonlySet<number>,
): Map<number, number> {
  const out = new Map<number, number>();
  for (let d = 1; d <= 5; d++) {
    out.set(d, 0);
  }
  const count = daysInMonth(year, month);
  for (let day = 1; day <= count; day++) {
    const n = new Date(year, month - 1, day).getDay();
    if (out.has(n) && !closed.has(day)) {
      out.set(n, (out.get(n) ?? 0) + 1);
    }
  }
  return out;
}
