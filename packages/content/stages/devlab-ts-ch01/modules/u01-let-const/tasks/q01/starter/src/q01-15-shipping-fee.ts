// 問15 送料を返す。基本は500円。小計が3000円以上なら0円。会員なら小計に関係なく0円
// 入力: subtotal（小計。0 以上の整数の円）、isMember（会員なら true、そうでなければ false）
// 出力: 送料（number）。基本は 500 円。小計が 3000 円以上なら 0 円。会員なら小計に関係なく 0 円
// 例:
//   shippingFee(2000, false) → 500
//   shippingFee(3000, false) → 0（ちょうど 3000 円でも無料）
//   shippingFee(100, true) → 0
// 条件: 送料は let の変数に入れ、条件に当てはまったときに入れ直す。
//
// 復習 問9、問14

export function shippingFee(subtotal: number, isMember: boolean): number {
  // ここに書く
}
