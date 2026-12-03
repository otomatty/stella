// 問10 空の文字列なら true を返す
// 引数: text（文字列）
// 出力: text が空の文字列なら true、そうでなければ false（boolean）
// 例:
//   isEmpty("") → true
//   isEmpty("a") → false
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (string)、戻り値の型は boolean になる。型を付け直すとエディターが知らせる誤りは、あわせて直す。
export function isEmpty(text: any): any {
  return (text.length = 0);
}
