// 問8 プランの月額と利用期間の合計を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Plan 型は定義済み。
//
// 1. planPrice
//   引数: plan（Plan）
//   戻り値: number
//     plan が "free" → 0
//     plan が "pro" → 1000
//     plan が "enterprise" → 5000
//   例: planPrice("pro") → 1000
//
// 2. planTotal
//   引数: plan（Plan）
//   引数: months（number）※ 利用月数。0以上の整数
//   戻り値: number
//     12か月未満 → 月額に月数を掛けた金額
//     12か月以上 → 月額に月数を掛けた金額から10%引き
//   条件:
//     - 月額は planPrice で求める
//     - 割引後は1円未満を切り捨てる
//   例: planTotal("pro", 12) → 10800
//   例: planTotal("pro", 0) → 0
//
// 復習 問4、問7、01章Q02問11

export type Plan = "free" | "pro" | "enterprise";

export function planPrice() {}
