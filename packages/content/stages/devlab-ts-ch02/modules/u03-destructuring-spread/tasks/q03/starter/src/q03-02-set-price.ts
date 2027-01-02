// 問2 price だけを変えた新しい Item を返す
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
// Item 型は定義済み。
//
// setPrice
//   引数: item（Item）
//   引数: price（number）
//   戻り値: Item
//     item の price だけを引数の price に置き換えた商品
//   条件:
//     - スプレッド構文で新しいオブジェクトを作る
//     - 元のオブジェクトを変えない
//   例:
//     item: { id: 1, name: "りんご", price: 150, stock: 12 }
//     price: 120
//     結果: { id: 1, name: "りんご", price: 120, stock: 12 }
//   例:
//     item: { id: 5, name: "茶", price: 120, stock: 8 }
//     price: 0
//     結果: { id: 5, name: "茶", price: 0, stock: 8 }
//   （図は Web の問題ページにあります）

export type Item = { id: number; name: string; price: number; stock: number };

export function setPrice() {}
