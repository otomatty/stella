// 問3 文字数を返す
// 引数と戻り値の any を具体的な型に直す。
// エディターが知らせる誤りがあれば直す。
//
// lengthOf
//   引数: text（string）※ 空の文字列でもよい
//   戻り値: number
//     text の文字数。空白も数え、空の文字列なら0
//   例: lengthOf("abc") → 3
//   例: lengthOf("") → 0
//
// 復習 問2、01章Q05問1

export function lengthOf(text: any): any {
  return text.length;
}
