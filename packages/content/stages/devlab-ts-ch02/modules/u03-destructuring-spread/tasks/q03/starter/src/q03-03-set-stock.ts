// 問3 stock だけを変えた新しい Item を返す
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
// Item 型は定義済み。
//
// setStock
//   引数: item（Item）
//   引数: stock（number）
//   戻り値: Item
//     item の stock だけを引数の stock に置き換えた商品
//   条件:
//     - スプレッド構文で新しいオブジェクトを作る
//     - 元のオブジェクトを変えない
//   例:
//     item: { id: 1, name: "りんご", price: 150, stock: 12 }
//     stock: 0
//     結果: { id: 1, name: "りんご", price: 150, stock: 0 }
//
// 復習 問2、02章Q02問8

export type Item = { id: number; name: string; price: number; stock: number };

export function setStock() {}
