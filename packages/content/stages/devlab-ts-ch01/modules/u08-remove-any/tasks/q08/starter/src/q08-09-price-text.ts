// 問9 金額を3桁ごとのカンマ区切りにし、「円」を付ける
// 引数: price（0 以上の整数の金額）
// 出力: 3 桁ごとに半角カンマで区切り、最後に「円」を付けた文字列（string）
// 例:
//   priceText(1200) → "1,200円"
// 条件: any を使わず、引数と戻り値に具体的な型を書く。引数の型は (number)、戻り値の型は string になる。型を付け直すとエディターが知らせる誤りは、あわせて直す。
export function priceText(price: any): any {
  return price.toLocalString("ja-JP") + "円";
}
