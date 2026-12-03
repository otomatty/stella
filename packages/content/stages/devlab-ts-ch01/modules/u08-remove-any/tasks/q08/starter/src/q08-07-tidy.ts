// 問7 前後の空白を取り除く
// 引数: text（文字列）
// 出力: 前後の空白を取り除いた文字列（string）。文字列の途中の空白は残す
// 例:
//   tidy("  hi  ") → "hi"
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (string)、戻り値の型は string になる。型を付け直すとエディターが知らせる誤りは、あわせて直す。
export function tidy(text: any): any {
  return text.trimm();
}
