// 問12 値引き後の金額と、送料を含む支払額を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. payAmount
//   引数: order（{ price: number; coupon?: number }）※ coupon は値引き額
//   戻り値: number
//     coupon が数値 → price から coupon を引いた金額
//     coupon が undefined → 0円引きなので price のまま
//   補足: ?? が使える
//   例: payAmount({ price: 1000, coupon: 200 }) → 800
//   例: payAmount({ price: 300, coupon: 600 }) → -300
//
// 2. totalDue
//   引数: order（{ price: number; coupon?: number; shipping?: number }）※ shipping は送料
//   戻り値: number
//     値引き後の金額に送料を足した支払額
//   条件:
//     - 値引き後の金額は payAmount で求め、負なら0にする
//     - 送料は undefined のときだけ500円とし、0円の指定は残す
//   例: totalDue({ price: 800 }) → 1300
//   例: totalDue({ price: 800, coupon: 100, shipping: 0 }) → 700
//   （図は Web の問題ページにあります）
//
// 復習 問4、問6、問11、02章Q01問9、02章Q01問11

export function payAmount() {}
