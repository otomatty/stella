// 問17 件数の後ろに「件」を付ける
// 引数: count（件数の数）
// 出力: 件数の後ろに「件」を付けた文字列（string）
// 例:
//   countLabel(3) → "3件"
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (number)、戻り値の型は string になる。型を付け直すとエディターが知らせる誤りは、あわせて直す。
export function countLabel(count: any): any {
  return count + "件";
}
