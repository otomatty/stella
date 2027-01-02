// 問4 stock を amount だけ増やした新しい Item を返す
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
// Item 型は定義済み。
//
// addStock
//   引数: item（Item）
//   引数: amount（number）※ 在庫に足す数
//   戻り値: Item
//     item の stock に amount を足し、ほかの値はそのまま
//   条件:
//     - amount が0でも、スプレッド構文で新しいオブジェクトを作る
//     - 元のオブジェクトを変えない
//   例:
//     item: { id: 1, name: "りんご", price: 150, stock: 12 }
//     amount: 8
//     結果: { id: 1, name: "りんご", price: 150, stock: 20 }
//   例:
//     item: { id: 2, name: "茶", price: 250, stock: 4 }
//     amount: 0
//     結果: { id: 2, name: "茶", price: 250, stock: 4 }
//
// 復習 問2、問3、02章Q02問15

export type Item = { id: number; name: string; price: number; stock: number };

export function addStock() {}
