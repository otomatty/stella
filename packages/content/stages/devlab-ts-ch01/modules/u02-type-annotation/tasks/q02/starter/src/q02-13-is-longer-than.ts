// 問13 文字数が基準を満たすか調べる
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isLongerThan
//   引数: text（string）※ 空の文字列の文字数は0
//   引数: length（number）※ 文字数の基準
//   戻り値: boolean
//     文字数が length より多い → true
//     文字数が length と同じか少ない → false
//   例: isLongerThan("hello", 3) → true
//   例: isLongerThan("hi", 2) → false
//
// 2. fitsLabel
//   引数: text（string）※ 空の文字列の文字数は0
//   引数: min（number）※ 文字数の下限。0以上の整数
//   引数: max（number）※ 文字数の上限。0以上の整数
//   戻り値: boolean
//     文字数が min 以上かつ max 以下 → true
//     それ以外（min が max より大きい場合も含む） → false
//   条件: 上限の判定に isLongerThan を使う
//   例: fitsLabel("abc", 2, 3) → true
//   例: fitsLabel("abc", 0, 2) → false
//
// 復習 問3、問4、問10、01章Q01問14

export function isLongerThan() {}
