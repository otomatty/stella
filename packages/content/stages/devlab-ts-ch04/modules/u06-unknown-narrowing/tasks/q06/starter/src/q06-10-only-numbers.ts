// 問10 数値だけを取り出し、有限の数を合計する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. onlyNumbers
//   引数: values（readonly unknown[]）
//   戻り値: number[]
//     数値の要素を入力順に集めた配列。数値がなければ []
//   条件:
//     - for-of で繰り返し、push で結果の配列に足す
//     - typeof で型を確認する。NaN や無限大も数値に含める
//   例: onlyNumbers([1, "2", 3]) → [1, 3]
//
// 2. finiteTotal
//   引数: values（readonly unknown[]）
//   戻り値: number
//     有限の数の合計。対象がなければ 0
//   条件:
//     - onlyNumbers で数値だけを取り出す
//     - 数値に見える文字列、NaN、無限大は合計から除く
//   例: finiteTotal([1, Infinity, NaN, "4", null, -3]) → -2
//
// 復習 問3、問9、04章Q01問7、04章Q03問1

export function onlyNumbers() {}
