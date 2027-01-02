// 問題
// 買い物かごの合計金額と、割り勘で1人が払う金額を求める。
// 関数を2つ書く。1つ目は雛形を完成させる。
// 2つ目は function で宣言して追加する。引数と戻り値に型注釈を付けて export する。
//
// 1. checkout
//   引数: price（number）※ 商品1個の値段（円）
//   引数: quantity（number）※ 商品の個数
//   引数: coupon（number）※ クーポンで引く金額（円）
//   戻り値: number
//     値引き後の金額が5000円以上 → 値引き後の金額そのまま（送料無料）
//     値引き後の金額が5000円未満 → 値引き後の金額に送料500円を足した合計
//   条件:
//     - 小計から coupon を引いた金額を値引き後の金額とする
//     - coupon が小計より大きければ、値引き後の金額は0円
//     - 変数は const で宣言し、値を入れ直す変数だけ let にする
//     - var は使わない
//   補足:
//     - 小計は price × quantity
//     - const・let・var の条件は、書き方のチェックでも確かめる
//   例: checkout(1000, 5, 0) → 5000
//   例: checkout(100, 1, 500) → 500
//   （図は Web の問題ページにあります）
//
// 2. share
//   引数: price（number）※ 商品1個の値段（円）
//   引数: quantity（number）※ 商品の個数
//   引数: coupon（number）※ クーポンで引く金額（円）
//   引数: people（number）※ 人数。1以上の整数
//   戻り値: number
//     送料込みの合計を人数で割り、100円単位に切り上げた金額
//   条件:
//     - 送料込みの合計は checkout で求める
//     - 1人分がすでに100円単位ならそのまま
//   例: share(2500, 2, 1, 2) → 2800
//   例: share(2500, 2, 0, 2) → 2500
//
// 復習 問2、問14、問15

export function checkout(price: number, quantity: number, coupon: number): number {
  // ここに書く
}
