// 問5 英字を大文字にする
// 引数と戻り値の any を具体的な型に直す。
// エディターが知らせる誤りがあれば直す。
//
// shout
//   引数: text（string）※ 英字の文字列。空の文字列でもよい
//   戻り値: string
//     小文字の英字をすべて大文字にした文字列
//   例: shout("abc") → "ABC"
//   例: shout("") → ""
//
// 復習 問2、問3、01章Q05問2

export function shout(text: any): any {
  return text.toUppercase();
}
