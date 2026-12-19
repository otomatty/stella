// 問12 { price, coupon? } の支払額（price - coupon）を返す。coupon がなければ 0円引き
//     例: payAmount({ price: 1000, coupon: 200 }) → 800
// 引数と戻り値には型注釈を付けます。
// 値が省略されている場合は、?? で補えます。
export function payAmount(order: { price: number; coupon?: number }): number {
  return order.price - (order.coupon ?? 0);
}

export function totalDue(order: { price: number; coupon?: number; shipping?: number }): number {
  return Math.max(0, payAmount(order)) + (order.shipping ?? 500);
}
