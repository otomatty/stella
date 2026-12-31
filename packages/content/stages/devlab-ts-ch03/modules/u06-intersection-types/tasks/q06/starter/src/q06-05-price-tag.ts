// 問5 「りんご 150円」を返す
//
// 商品名と「円」を付けた価格を、半角スペースでつないで返します。
//
// **条件**
//
// - `priceTag` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 商品を受け取る引数の型は `Named & Priced` と書く
//
// **例**
//
// ```ts
// priceTag({ name: "りんご", price: 150 })
// → "りんご 150円"
// ```
//
// 復習 問1、問2、02章Q01問7

export type Named = { name: string };

export type Priced = { price: number };

export function priceTag() {}
