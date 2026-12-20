// 問16 stock を 0 にした新しい Item を返す
//     例: resetStock(りんご) → stock が 0 の新しい Item
// 引数と戻り値には型注釈を付けます。
// 定義済みの Item 型を使います。
// 元のオブジェクトを変えず、スプレッド構文で新しいオブジェクトを作ります。
//
// 追加する関数も同じファイルから export します。
// clearance(item: Item): { item: Item; removedValue: number }
// 在庫を0にする前の評価額（価格 × 在庫）と、resetStock で作った在庫0の商品をまとめます。元の商品は変えません。
// 例 clearance(Object.freeze({id:1,name:"紙",price:35,stock:4})) → {item:{id:1,name:"紙",price:35,
//   stock:0},removedValue:140}
// resetStock は function で宣言し、スプレッド構文を使います。
//
// 復習 問2、問11、問15、02章Q01問9、02章Q02問8

export type Item = { id: number; name: string; price: number; stock: number };

export function resetStock() {}
