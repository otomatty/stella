// 問20 店が開いていれば true。平日は9時以上18時未満、休日は10時以上15時未満に開いている
// 引数: hour（number。0〜23 の時刻）、isHoliday（boolean。休日なら true）
// 出力: 店が開いていれば true、閉まっていれば false（boolean）。平日は 9 時以上 18 時未満、休日は 10 時以上 15 時未満に開いている
// 例:
//   isOpen(9, false) → true
//   isOpen(18, false) → false（18 時ちょうどは閉まっている）
//   isOpen(9, true) → false
//   isOpen(14, true) → true
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (number, boolean)、戻り値の型は boolean になる。
export function isOpen() {}
