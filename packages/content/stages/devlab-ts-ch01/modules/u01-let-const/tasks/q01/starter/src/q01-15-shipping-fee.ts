// 問15 送料を返す
// 次の関数を完成させる。
//
// shippingFee
//   引数: subtotal（number）※ 小計。0円以上の整数
//   引数: isMember（boolean）※ 会員なら true、それ以外は false
//   戻り値: number
//     会員 → 0円（小計に関係なく無料）
//     会員でなく小計が3000円以上 → 0円（ちょうど3000円も無料）
//     会員でなく小計が3000円未満 → 500円
//   条件: 基本の送料を let の変数に入れ、無料のときに入れ直す
//   例: shippingFee(2000, false) → 500
//   例: shippingFee(3000, false) → 0
//   （図は Web の問題ページにあります）
//
// 復習 問9、問14

export function shippingFee(subtotal: number, isMember: boolean): number {
  // ここに書く
}
