// 問13 数字があるかと、コードが使えるかを調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. hasDigit
//   引数: text（string）
//   戻り値: boolean
//     半角の数字（0〜9）が1文字以上ある → true
//     それ以外（「三」など） → false
//   条件: 正規表現 /\d/ の test メソッドを使う
//   補足: 判定式の結果は return の1行で返せる
//   例: hasDigit("abc1") → true
//   例: hasDigit("三") → false
//
// 2. canUseCode
//   引数: text（string）※ 確かめるコード
//   戻り値: boolean
//     先頭が "g" で、数字があり、途中に半角スペースがない → true
//     それ以外 → false
//   条件:
//     - 前後の空白を除き、英字を小文字にそろえた文字列を調べる
//     - 数字があるかの判定に hasDigit を使う
//   例: canUseCode(" G0a ") → true
//   例: canUseCode("g a1") → false
//
// 復習 問6、問8、問12、01章Q05問6、01章Q05問9

export function hasDigit() {}
