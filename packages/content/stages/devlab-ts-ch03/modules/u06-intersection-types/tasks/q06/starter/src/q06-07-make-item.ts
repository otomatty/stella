// 問7 名前と価格を持つ商品を作り、値引きに下限を設ける
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `makeItem`
//
// `name` と `price` をまとめた商品を返します。
//
// **条件**
//
// - `makeItem` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 戻り値の型は `Named & Priced` と書く
//
// **例**
//
// ```ts
// makeItem("りんご", 150)
// → { name: "りんご", price: 150 }
// ```
//
// ## 2. `saleItem`
//
// 元の商品と同じ名前で、値引きした商品を返します。
//
// ```ts
// saleItem(item: Named & Priced, off: number): Named & Priced
// ```
//
// | 元の価格から `off` 円を引いた値 | 新しい価格 |
// | --- | --- |
// | `0` 円以上 | 引いた値 |
// | `0` 円より小さい | `0` 円 |
//
// - 元の価格と値引き額 `off` は、どちらも `0` 以上の整数です。
// - 元の商品は変えません。
//
// **条件**
//
// - 新しい商品は `makeItem` で作る
//
// **例**
//
// ```ts
// saleItem({ name: "茶", price: 100 }, 30)
// → { name: "茶", price: 70 }
// ```
//
// 復習 問2、問6、02章Q01問8

export type Named = { name: string };

export type Priced = { price: number };

export function makeItem() {}
