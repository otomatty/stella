// 問3 文字数を返す
// 引数: text（文字列。空でもよい）
// 出力: text の文字数（number）
// 例:
//   lengthOf("abc") → 3
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (string)、戻り値の型は number になる。
// 型を付け直すとエディターが知らせる誤りは、あわせて直す。
//
// 復習　問2、01章Q05問1

export function lengthOf(text: any): any {
  return text.length;
}
