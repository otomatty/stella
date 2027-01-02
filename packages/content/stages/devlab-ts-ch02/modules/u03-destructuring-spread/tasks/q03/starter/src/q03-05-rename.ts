// 問5 name だけを変えた新しい Item を返す
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
// Item 型は定義済み。
//
// rename
//   引数: item（Item）
//   引数: name（string）
//   戻り値: Item
//     item の name だけを引数の name に置き換えた商品
//   条件:
//     - スプレッド構文で新しいオブジェクトを作る
//     - 元のオブジェクトを変えない
//   例:
//     item: { id: 1, name: "りんご", price: 150, stock: 12 }
//     name: "青りんご"
//     結果: { id: 1, name: "青りんご", price: 150, stock: 12 }
//
// 復習 問2、問3、02章Q01問5

export type Item = { id: number; name: string; price: number; stock: number };

export function rename() {}
