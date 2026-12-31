// 問14 月の番号に対応する名前を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// 定数 MONTH_NAMES は定義済み。
//
// monthName
//   引数: month（number）※ 月の番号
//   戻り値: string
//     1から12までの整数 → MONTH_NAMES の対応する名前
//     対応する月がない（0や13など） → Error を投げる
//   例: monthName(12) → "12月"
//   例: monthName(0) → Error を投げる
//
// 復習 問3、問9、問10、03章Q03問5、02章Q04問12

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
