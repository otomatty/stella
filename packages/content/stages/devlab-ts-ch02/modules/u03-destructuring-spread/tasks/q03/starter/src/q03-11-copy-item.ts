// 問11 中身が同じで、別のオブジェクトになった Item を返す
//     例: copyItem(りんご) → りんごと同じ中身の、新しい Item
// 引数と戻り値には型注釈を付けます。
// 定義済みの Item 型を使います。
// 元のオブジェクトを変えず、スプレッド構文で新しいオブジェクトを作ります。
//
// 追加する関数も同じファイルから export します。
// duplicateItem(item: Item, id: number): Item
// copyItem を使って別の id の商品を作ります。名前の末尾には「（複製）」を付け、在庫は0、価格はそのままです。
// 例　duplicateItem({id:1,name:"米",price:200,stock:4},5) → {id:5,name:"米（複製）",price:200,stock:0}
// copyItem は function で宣言し、スプレッド構文を使います。
//
// 復習　問2、問4、問5、02章Q02問8

export type Item = { id: number; name: string; price: number; stock: number };

export function copyItem() {}
