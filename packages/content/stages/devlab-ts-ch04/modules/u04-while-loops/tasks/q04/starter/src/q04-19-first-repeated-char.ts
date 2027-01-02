// 問19 いちばん早く繰り返し現れる文字を探す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. firstRepeatedChar
//   引数: text（string）
//   戻り値: string | undefined
//     重複がある → 2回目の登場がいちばん早い文字
//     重複がない → undefined
//   条件:
//     - function で宣言する
//     - 見つかったら break で抜ける
//   例: firstRepeatedChar("abcbd") → "b"
//
// 2. repeatedLetter
//   引数: text（string）
//   戻り値: string | undefined
//     英字の重複がある → 2回目の登場がいちばん早い英字の小文字
//     英字の重複がない → undefined
//   条件:
//     - 空白や英字（A〜Z、a〜z）以外の文字は飛ばす
//     - 大文字と小文字を同じ英字として扱い、firstRepeatedChar で探す
//   例: repeatedLetter("  A9b ! B a") → "b"
//   例: repeatedLetter("12345") → undefined
//
// 復習 問10、問11、問18、01章Q05問9、04章Q03問19

export function firstRepeatedChar() {}
