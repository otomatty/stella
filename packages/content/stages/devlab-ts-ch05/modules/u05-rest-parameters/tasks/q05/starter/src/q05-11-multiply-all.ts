// 問11 数値を掛け合わせ、指定された上限に収める
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. multiplyAll
//   引数: ...numbers（number[]）※ 個数は自由
//   戻り値: number
//     引数がある → すべての数値の積
//     引数が1つもない → 1
//   例: multiplyAll(2, 3, 4) → 24
//
// 2. productWithin
//   引数: max（number）※ 上限。0以上
//   引数: ...factors（number[]）※ 0以上の数値。個数は自由
//   戻り値: number
//     積が max を超える → max
//     それ以外 → 積
//   条件: multiplyAll で積を求める。掛ける数がなければ積は 1
//   例: productWithin(10, 25, 0) → 0
//   例: productWithin(4) → 1
//
// 復習 問1、問7、問8、01章Q04問9、05章Q02問5

export function multiplyAll() {}
