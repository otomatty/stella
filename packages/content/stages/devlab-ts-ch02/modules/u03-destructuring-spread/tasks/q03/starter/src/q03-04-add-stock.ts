// 問4 stock を amount だけ増やした新しい Item を返す
//     例: addStock(在庫12のりんご, 8) → stock が 20 の新しい Item
// 引数と戻り値には型注釈を付けます。
// 定義済みの Item 型を使います。
// 元のオブジェクトを変えず、スプレッド構文で新しいオブジェクトを作ります。
// addStock は function で宣言し、スプレッド構文を使います。
//
// 復習　問2、問3、02章Q02問15

export type Item = { id: number; name: string; price: number; stock: number };

export function addStock() {}
