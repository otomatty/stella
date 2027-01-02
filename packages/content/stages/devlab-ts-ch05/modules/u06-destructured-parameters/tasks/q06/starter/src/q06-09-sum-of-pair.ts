// 問9 2つの数値を足して倍率を掛ける
// 関数を2つ、function で書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. sumOfPair
//   引数: { a, b }（{ a: number; b: number }）
//   戻り値: number
//     a と b の合計
//   条件: 引数の位置で分割代入する
//   例: sumOfPair({ a: 2, b: 5 }) → 7
//
// 2. weighted
//   引数: { a, b }（{ a: number; b: number }）
//   引数: scale（number）※ 倍率。省略すると 1
//   戻り値: number
//     a と b の合計に scale を掛けた値。scale が 0 なら 0
//   条件:
//     - 1つ目の引数は引数の位置で分割代入する
//     - 省略時の値は scale = 1 のように引数に書き、型注釈は付けない
//     - 合計は sumOfPair で求める
//   例: weighted({ a: 2, b: 5 }, 3) → 21
//   例: weighted({ a: -2, b: 1 }) → -1
//
// 復習 問2、問4、05章Q01問1、05章Q04問10

export function sumOfPair() {}
