// 問16 0より大きい数や支払額を数える
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. countPositive
//   引数: numbers（readonly number[]）
//   戻り値: number
//     0より大きい要素の数。空の配列なら0
//   補足: filter が使える
//   例: countPositive([3, -1, 0, 5]) → 2
//   例: countPositive([]) → 0
//
// 2. paidLines
//   引数: lines（readonly { price: number; count: number; coupon?: number }[]）※ 支払いの各行。coupon は値引き額
//   戻り値: number
//     支払額が0より大きい行の数。該当する行がなければ0
//   条件:
//     - 各行の価格 × 個数から値引き額を1回引いた値が支払額
//     - coupon が undefined なら値引き額は0
//     - 支払額が0より大きい行は countPositive で数える
//   例:
//     lines: [
//       { price: 3, count: 2, coupon: 5 },
//       { price: 4, count: 1, coupon: 4 },
//       { price: 10, count: 1 },
//     ]
//     結果: 2
//   例: paidLines([{ price: 10, count: 0 }]) → 0
//
// 復習 問5、問7、問14、02章Q01問9、02章Q02問12

export function countPositive() {}
