// 問16 正の有限な数値だけを足す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. isPositiveNumber
//   引数: n（number）
//   戻り値: boolean
//     n が0より大きい → true
//     それ以外 → false
//   条件: アロー関数で書く
//   補足: 中身が1つの式なら { } と return は省略できる
//   例: isPositiveNumber(-1) → false
//
// 2. sumPositive
//   引数: values（readonly number[]）
//   戻り値: number
//     条件に合う値の合計。該当なしなら 0
//   条件:
//     - アロー関数を const に代入する
//     - 有限で、isPositiveNumber が true の値だけを足す。NaN は除く
//   例: sumPositive([Infinity, 2, -1, 3]) → 5
//   例: sumPositive([-2, 0, NaN]) → 0
//
// 復習 問7、問13、問15、01章Q04問12、04章Q03問1

export const isPositiveNumber = () => {};
