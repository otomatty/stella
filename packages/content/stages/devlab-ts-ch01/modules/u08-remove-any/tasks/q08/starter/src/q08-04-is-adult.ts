// 問4 20歳以上なら true を返す
// 引数: age（年齢の数）
// 出力: 20 歳以上なら true、19 歳以下なら false（boolean）
// 例:
//   isAdult(20) → true
//   isAdult(19) → false
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (number)、戻り値の型は boolean になる。
// 型を付け直すとエディターが知らせる誤りは、あわせて直す。
//
// 復習 問1、01章Q02問3

export function isAdult(age: any): any {
  return age >= 20;
}
