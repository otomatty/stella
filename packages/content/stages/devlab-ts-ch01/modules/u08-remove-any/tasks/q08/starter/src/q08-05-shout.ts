// 問5 英字を大文字にする
// 引数: text（英字の文字列）
// 出力: text を大文字にした文字列（string）
// 例:
//   shout("abc") → "ABC"
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (string)、戻り値の型は string になる。
// 型を付け直すとエディターが知らせる誤りは、あわせて直す。
//
// 復習 問2、問3、01章Q05問2

export function shout(text: any): any {
  return text.toUppercase();
}
