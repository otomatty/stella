// 問13 text を times 回つなげる
// 引数: text（文字列）、times（回数。0 以上の整数）
// 出力: text を times 回つなげた文字列（string）
// 例:
//   repeat("ha", 3) → "hahaha"
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (string, number)、戻り値の型は string になる。型を付け直すとエディターが知らせる誤りは、あわせて直す。
export function repeat(text: any, times: any): any {
  return text.repeat(times);
}
