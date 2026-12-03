// 問14 2つの数のうち大きい方を返す
// 引数: a、b（2つの数）
// 出力: 2つのうち大きいほう（number）
// 例:
//   larger(3, 7) → 7
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (number, number)、戻り値の型は number になる。型を付け直すとエディターが知らせる誤りは、あわせて直す。
export function larger(a: any, b: any): any {
  return Math.max(a, b);
}
