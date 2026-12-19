// 問17 { year, month, day } を「2026-12-04」の形にする（月と日は2桁）
//     例: ymd({ year: 2026, month: 12, day: 4 }) → "2026-12-04"
// 引数と戻り値には型注釈を付けてください。
// オブジェクトは引数の位置で分割代入してください。

export function ymd({ year, month, day }: { year: number; month: number; day: number }): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function calendarText({
  year,
  month = 1,
  day = 1,
}: {
  year: number;
  month?: number;
  day?: number;
}): string {
  const leap = year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
  const days = month === 2 ? (leap ? 29 : 28) : [4, 6, 9, 11].includes(month) ? 30 : 31;
  if (
    !Number.isInteger(month) ||
    !Number.isInteger(day) ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > days
  ) {
    throw new Error("日付が不正です");
  }
  return ymd({ year, month, day });
}
