// 問1 クーポンが適用される境界を直す
// `couponPrice(total)` は、購入額 `total`（0 円以上の整数）が 1,000 円以上なら 100 円引いた金額を返します。
// 1,000 円未満なら購入額をそのまま返します。
//
// 症状は、ちょうど 1,000 円のときに割引されないことです。
// 期待する結果は `couponPrice(1000) → 900` です。

export function couponPrice(total) {
  if (total > 1000) {
    return total - 100;
  }
  return total;
}
