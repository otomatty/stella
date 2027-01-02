// 問16 在庫を0にして、減らした在庫の金額を求める
// 関数を2つ書く。どちらも export する。
// Item 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. resetStock
//   引数: item（Item）
//   戻り値: Item
//     item の stock だけを0にした商品
//   条件:
//     - function で宣言する
//     - スプレッド構文で新しいオブジェクトを作る
//     - 元のオブジェクトを変えない
//   例:
//     item: { id: 1, name: "りんご", price: 150, stock: 12 }
//     結果: { id: 1, name: "りんご", price: 150, stock: 0 }
//
// 2. clearance
//   引数: item（Item）
//   戻り値: { item: Item; removedValue: number }
//     item → resetStock で作った在庫0の新しい商品
//     removedValue → 元の価格 × 元の在庫（在庫が0なら0）
//   条件: 元の商品を変えない
//   例:
//     item: { id: 1, name: "紙", price: 35, stock: 4 }
//     結果: { item: { id: 1, name: "紙", price: 35, stock: 0 }, removedValue: 140 }
//   例:
//     item: { id: 0, name: "筆", price: 20, stock: 0 }
//     結果: { item: { id: 0, name: "筆", price: 20, stock: 0 }, removedValue: 0 }
//
// 復習 問2、問11、問15、02章Q01問9、02章Q02問8

export type Item = { id: number; name: string; price: number; stock: number };

export function resetStock() {}
