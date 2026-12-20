// 問18 英字の母音（a, e, i, o, u）を取り除く（replaceAll を5回使うか、正規表現 /[aeiou]/g と replace）
// 引数: text（string。英小文字の文字列）
// 出力: text から母音（a, e, i, o, u）をすべて取り除いた文字列（string）。母音だけなら空の文字列
// 例:
//   removeVowels("typescript") → "typscrpt"
//   removeVowels("aeiou") → ""
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (string)、戻り値の型は string になる。
//
// 追加する関数も同じファイルから export します。
// shortCode(word: string): string
// 英字の単語から前後の空白を除いて小文字にし、removeVowels で母音を除きます。
// 残った英字の先頭3文字までを大文字で返します。残らなければ「---」です。
// 例 shortCode(" Orange ") → "RNG"
//
// 復習 問2、問3、問9、01章Q01問16、01章Q02問10

export function removeVowels() {}
