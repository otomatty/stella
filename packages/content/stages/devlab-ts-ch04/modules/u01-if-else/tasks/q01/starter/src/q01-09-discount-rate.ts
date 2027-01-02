// 問9 合計額に応じた割引率と会員の支払額を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. discountRate
//   引数: total（number）※ 合計額（円）
//   戻り値: number
//     10000円以上 → 0.1
//     5000円以上 10000円未満 → 0.05
//     5000円未満 → 0
//   条件: if-else か三項演算子で場合を分ける
//   例: discountRate(6000) → 0.05
//
// 2. bill
//   引数: total（number）※ 合計額（円）。0以上の整数
//   引数: member（boolean）※ 会員なら true
//   戻り値: number
//     会員 → total から値引額を引いた金額
//     非会員 → total
//   条件: 値引額は total に discountRate の割引率を掛け、1円未満を切り捨てる
//   例: bill(5001, true) → 4751
//
// 復習 問4、問8、01章Q02問11、02章Q01問9

export function discountRate() {}
