// 問14 月（1〜12）から MONTH_NAMES の名前を返す。範囲外なら Error を投げる
//     例: monthName(4) → "4月"
// 引数と戻り値に型注釈を付ける。
//
// 復習　問3、問9、問10、03章Q03問5、02章Q04問12

export const MONTH_NAMES = [
  "1月",
  "2月",
  "3月",
  "4月",
  "5月",
  "6月",
  "7月",
  "8月",
  "9月",
  "10月",
  "11月",
  "12月",
] as const;

export function monthName() {}
