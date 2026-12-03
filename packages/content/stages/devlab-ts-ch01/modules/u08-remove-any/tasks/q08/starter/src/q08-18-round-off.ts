// 問18 小数点以下を四捨五入する
// 引数: n（小数を含む数）
// 出力: 小数点以下を四捨五入した整数（number）
// 例:
//   roundOff(2.6) → 3
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (number)、戻り値の型は number になる。型を付け直すとエディターが知らせる誤りは、あわせて直す。
export function roundOff(n: any): any {
  return Math.round(n);
}
