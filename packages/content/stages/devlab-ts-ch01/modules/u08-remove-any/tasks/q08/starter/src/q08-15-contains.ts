// 問15 text に word が含まれていれば true を返す
// 引数: text（文字列）、word（探す文字列）
// 出力: text の中に word が含まれていれば true、含まれていなければ false（boolean）
// 例:
//   contains("TypeScript", "Script") → true
//   contains("TypeScript", "Java") → false
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (string, string)、戻り値の型は boolean になる。型を付け直すとエディターが知らせる誤りは、あわせて直す。
export function contains(text: any, word: any): any {
  return text.contain(word);
}
