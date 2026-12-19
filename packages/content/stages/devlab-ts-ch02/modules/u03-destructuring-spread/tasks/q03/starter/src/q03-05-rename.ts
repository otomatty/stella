// 問5 name だけを変えた新しい Item を返す
//     例: rename(りんご, "青りんご") → name が "青りんご" の新しい Item
// 引数と戻り値には型注釈を付けます。
// 定義済みの Item 型を使います。
// 元のオブジェクトを変えず、スプレッド構文で新しいオブジェクトを作ります。
// rename は function で宣言し、スプレッド構文を使います。
//
// 復習　問2、問3、02章Q01問5

export type Item = { id: number; name: string; price: number; stock: number };

export function rename() {}
