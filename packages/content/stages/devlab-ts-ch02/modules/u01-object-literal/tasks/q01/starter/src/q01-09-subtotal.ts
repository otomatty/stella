// 問9 注文の小計を求め、税込みの金額を表示する
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. subtotal
//   引数: line（{ price: number; quantity: number }）※ 1個の価格と個数
//   戻り値: number
//     価格 × 個数。どちらかが0なら0
//   補足: 型に type で名前を付けてもよい
//   例: subtotal({ price: 150, quantity: 3 }) → 450
//   例: subtotal({ price: 0, quantity: 100 }) → 0
//
// 2. totalText
//   引数: line（{ price: number; quantity: number }）※ 1個の価格と個数
//   戻り値: string
//     小計に10%の税を足した金額を "1,316円" の形で返す
//   条件:
//     - 小計は subtotal で求める
//     - 税額の1円未満は切り捨てる
//     - 金額は3桁ごとにカンマで区切り、末尾に "円" を付ける
//   例: totalText({ price: 399, quantity: 3 }) → "1,316円"
//   例: totalText({ price: 2, quantity: 0 }) → "0円"
//
// 復習 問7、問8、01章Q01問1、01章Q02問12

export function subtotal() {}
