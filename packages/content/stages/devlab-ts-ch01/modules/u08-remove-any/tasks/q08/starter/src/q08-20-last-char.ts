// 問20 最後の1文字を返す
// 引数: text（1 文字以上の文字列）
// 出力: text の最後の 1 文字（string）
// 例:
//   lastChar("abc") → "c"
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (string)、戻り値の型は string になる。型を付け直すとエディターが知らせる誤りは、あわせて直す。
export function lastChar(text: any): any {
  return text.slice(-1);
}
