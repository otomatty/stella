// 問14 価格が1000円以上か調べ、注文が送料無料になるか判定する
// 関数を2つ書く。どちらも export する。
// Item 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. isExpensive
//   引数: { price }（Item）
//   戻り値: boolean
//     価格が1000円以上 → true
//     価格が1000円未満 → false
//   条件:
//     - function で宣言する
//     - 引数の位置で { price } に分割代入する
//   例: isExpensive({ id: 1, name: "りんご", price: 150, stock: 12 }) → false
//   例: isExpensive({ id: 2, name: "メロン", price: 1000, stock: 1 }) → true
//
// 2. freeShipping
//   引数: item（Item）
//   引数: quantity（number）※ 注文する個数。整数
//   戻り値: boolean
//     個数が0以下か在庫を超える → false
//     個数が1以上で在庫以下 → 価格×個数の合計を isExpensive で調べた結果
//   条件: 価格と個数の積を価格にしたコピーを isExpensive に渡す
//   例: freeShipping({ id: 2, name: "茶", price: 500, stock: 2 }, 2) → true
//   例: freeShipping({ id: 2, name: "茶", price: 600, stock: 1 }, 2) → false
//   （図は Web の問題ページにあります）
//
// 復習 問1、問3、問12、01章Q06問16、02章Q01問9

export type Item = { id: number; name: string; price: number; stock: number };

export function isExpensive() {}
