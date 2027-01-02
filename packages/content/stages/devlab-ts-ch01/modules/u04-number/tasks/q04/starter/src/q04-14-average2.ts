// 問14 2つの数の平均を返す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. average2
//   引数: a（number）
//   引数: b（number）
//   戻り値: number
//     a と b の平均。割り切れなくても丸めない
//   例: average2(3, 8) → 5.5
//   例: average2(-2, 2) → 0
//
// 2. boundedAverage
//   引数: a（number）
//   引数: b（number）
//   戻り値: number
//     範囲に収めた2つの数の平均を整数に四捨五入した値
//   条件:
//     - a と b をそれぞれ0以上100以下に収める
//     - 範囲に収めた2つの数の平均は average2 で求める
//   例: boundedAverage(-50, 30) → 15
//   例: boundedAverage(125, 1) → 51
//
// 復習 問1、問9、01章Q01問4、01章Q02問16

export function average2() {}
