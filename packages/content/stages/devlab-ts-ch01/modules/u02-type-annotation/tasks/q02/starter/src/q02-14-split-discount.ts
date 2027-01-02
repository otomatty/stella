// 問14 割引後の1人分を円単位で切り上げる
// 次の関数を function で宣言する。
// 引数と戻り値に型注釈を付ける。
//
// splitDiscount
//   引数: total（number）※ 合計金額（円）
//   引数: coupon（number）※ クーポンの額（円）。0なら割引なし
//   引数: people（number）※ 人数。1人以上
//   戻り値: number
//     合計からクーポンの額を引いた金額が0円以下 → 0
//     それ以外 → 割引後の金額を人数で等分した1人分の額（円）
//   条件: 1人分の額は1円未満の端数を切り上げる
//   例: splitDiscount(1000, 100, 7) → 129
//   例: splitDiscount(100, 120, 2) → 0
//
// 復習 問1、問11、01章Q01問2

export function splitDiscount() {}
