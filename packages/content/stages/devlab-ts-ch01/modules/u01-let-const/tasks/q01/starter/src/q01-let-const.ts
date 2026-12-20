// 問題
// 買い物かごの合計金額を計算する関数 checkout を完成させてください。
//
// 1. 小計は price × quantity
// 2. 小計から coupon（円）を引く。ただし0円より小さくはしない
// 3. 2の金額が5000円以上なら送料は無料。5000円未満なら送料500円を足す
// 4. 合計金額を返す
//
// 条件
// - 変数は const で宣言する。後から値を入れ直す変数だけ let にする
// - var は使わない
// （この条件は、書き方のチェックでも確かめます）
//
// 追加する関数も同じファイルから export します。
// export function share(price: number, quantity: number, coupon: number, people: number): number { }
// 人数 people は1人以上の整数です。checkout で求めた送料込みの合計を割り勘にし、
// 1人分を100円単位で切り上げてください。
// 例 share(2500,2,1,2) → 2800
//
// 復習 問2、問14、問15

export function checkout(price: number, quantity: number, coupon: number): number {
  // ここに書く
}
