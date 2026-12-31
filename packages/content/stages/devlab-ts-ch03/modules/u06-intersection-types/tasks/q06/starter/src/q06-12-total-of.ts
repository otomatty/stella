// 問12 price の合計を返す
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `totalOf`
//
// 商品一覧の `price` を足し合わせて返します。
//
// **条件**
//
// - `totalOf` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 引数の型は `readonly (Named & Priced)[]` と書く
//
// **例**
//
// ```ts
// totalOf([
//   { name: "りんご", price: 150 },
//   { name: "みかん", price: 80 },
// ])
// → 230
// ```
//
// ## 2. `selectedTotal`
//
// 条件に合う商品の価格の合計を返します。
//
// ```ts
// selectedTotal(items: readonly (Named & Priced)[], cap: number | "無制限"): number
// ```
//
// | 上限 `cap` | 合計に入れる商品 |
// | --- | --- |
// | 数値 | 価格が `cap` 以下で、名前の前後の空白を除いても空にならない商品 |
// | `"無制限"` | 名前の前後の空白を除いても空にならない商品 |
//
// **条件**
//
// - 選んだ商品の価格は `totalOf` で合計する
//
// **例**
//
// ```ts
// selectedTotal(
//   [
//     { name: "茶", price: 100 },
//     { name: "羊羹", price: 300 },
//     { name: " ", price: 5 },
//   ],
//   100,
// )
// → 100
// ```
//
// 復習 問5、問6、問11、03章Q01問14、03章Q04問13

export type Named = { name: string };

export type Priced = { price: number };

export function totalOf() {}
