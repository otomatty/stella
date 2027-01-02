// 問18 英字の母音を取り除く
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. removeVowels
//   引数: text（string）※ 英小文字の文字列
//   戻り値: string
//     母音（a, e, i, o, u）をすべて除いた文字列
//     母音だけなら ""
//   補足:
//     - replaceAll を5回使う方法がある
//     - 正規表現 /[aeiou]/g と replace でも取り除ける
//   例: removeVowels("typescript") → "typscrpt"
//   例: removeVowels("aeiou") → ""
//
// 2. shortCode
//   引数: word（string）※ 前後に空白があってもよい英字の単語
//   戻り値: string
//     母音を除いて文字が残る → 先頭3文字までを大文字にした文字列
//     母音を除いて文字が残らない → "---"
//   条件:
//     - 前後の空白を除き、小文字にそろえる
//     - 母音を除くときは removeVowels を使う
//   例: shortCode(" Orange ") → "RNG"
//   例: shortCode("aEiOu") → "---"
//
// 復習 問2、問3、問9、01章Q01問16、01章Q02問10

export function removeVowels() {}
