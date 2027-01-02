// 問2 数値の型と NaN を分けて調べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. isNum
//   引数: value（unknown）
//   戻り値: value is number
//     number 型（NaN や Infinity も含む） → true
//     それ以外 → false
//   条件: any は使わない
//   例: isNum(NaN) → true
//
// 2. isUsableNumber
//   引数: value（unknown）
//   戻り値: boolean
//     数値で NaN 以外（Infinity も含む） → true
//     それ以外 → false
//   条件:
//     - isNum で型を確かめ、Number.isNaN で NaN を除く
//     - any は使わない
//   補足: NaN で false を返すため、false の側にも数値が残る
//   例: isUsableNumber(NaN) → false
//   例: isUsableNumber(0) → true

export function isNum() {}
