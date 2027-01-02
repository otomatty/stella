// 問8 代金を2人で分ける
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. half
//   引数: n（number）
//   戻り値: number
//     n の半分
//   条件: 関数式を const に代入する
//   例: half(9) → 4.5
//
// 2. splitBill
//   引数: total（number）※ 代金（円）。0以上の整数
//   戻り値: [number, number]
//     [1人目の金額, 2人目の金額]。1円余るなら1人目が多く払う
//   条件:
//     - 関数式を const に代入する
//     - 半額は half で求める
//   例: splitBill(9) → [5, 4]
//   例: splitBill(0) → [0, 0]
//
// 復習 問1、問4、01章Q04問14

export const half = function () {};
