// 問14 型 Product を Named & Priced & Identified として定義して export し、productText を書く
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Product`
//
// **条件**
//
// - `type` を使い、`Named & Priced & Identified` に `Product` という名前を付ける
//
// ## 2. `productText`
//
// `#` を付けた `id`、商品名、「円」を付けた価格を、半角スペースでつないで返します。
//
// ```ts
// productText(product: Product): string
// ```
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// productText({ id: 1, name: "りんご", price: 150 })
// → "#1 りんご 150円"
// ```
//
// ## 3. `saleLabel`
//
// 値引きを反映した商品の表示文字列を返します。
//
// ```ts
// saleLabel(product: Product, option: { coupon?: number }): string
// ```
//
// | `coupon` | 表示する価格 |
// | --- | --- |
// | ある | 元の価格から値引き額を引いた価格。0円より小さければ0円 |
// | ない | 元の価格 |
//
// - 元の商品は変えません。
//
// **条件**
//
// - 表示する文字列は `productText` で作る
//
// **例**
//
// ```ts
// saleLabel(Object.freeze({ id: 1, name: "本", price: 100 }), { coupon: 150 })
// → "#1 本 0円"
// ```
//
// 復習 問3、問5、問8、02章Q02問12、03章Q01問11

export type Named = { name: string };

export type Priced = { price: number };

export type Identified = { id: number };

// ここに型 Product と関数 productText を書く
