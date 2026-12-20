// 問12 { price, coupon? } の支払額（price - coupon）を返す。coupon がなければ 0円引き
//     例: payAmount({ price: 1000, coupon: 200 }) → 800
// 引数と戻り値には型注釈を付けます。
// 値が省略されている場合は、?? で補えます。
//
// 追加する関数も同じファイルから export します。
// totalDue(order: { price: number; coupon?: number; shipping?: number }): number
// payAmount の結果が負なら0にし、送料を加えます。送料が省略されたときだけ500円とします。
// 例 totalDue({price:800}) → 1300
//
// 復習 問4、問6、問11、02章Q01問9、02章Q01問11

export function payAmount() {}
