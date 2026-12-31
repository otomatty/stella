// 問6 price が limit 以下なら true
//
// | 商品の価格 `price` | 返す値 |
// | --- | --- |
// | `limit` 以下 | `true` |
// | `limit` より大きい | `false` |
//
// **条件**
//
// - `isCheap` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 商品を受け取る引数の型は `Named & Priced` と書く
//
// **例**
//
// ```ts
// isCheap({ name: "りんご", price: 150 }, 200)
// → true
// ```
//
// 復習 問1、問5、03章Q01問14

export type Named = { name: string };

export type Priced = { price: number };

export function isCheap() {}
