// 問1 分割代入で name と price を取り出し、「りんご 150円」の形にする
//     例: itemLabel(りんご) → "りんご 150円"
// 引数と戻り値には型注釈を付けます。
// 定義済みの Item 型を使います。
// itemLabel は function で宣言し、分割代入を使います。

export type Item = { id: number; name: string; price: number; stock: number };

export function itemLabel() {}
