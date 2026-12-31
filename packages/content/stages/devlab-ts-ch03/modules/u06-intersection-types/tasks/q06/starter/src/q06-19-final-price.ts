// 問19 型 Discounted を Priced & { discount: number } として定義して export し、finalPrice を書く
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Discounted`
//
// **条件**
//
// - `type` を使い、`Priced & { discount: number }` に `Discounted` という名前を付ける
//
// ## 2. `finalPrice`
//
// 元の価格 `price` から値引き額 `discount` を引いたあとの価格を返します。
//
// ```ts
// finalPrice(x: Discounted): number
// ```
//
// | `price - discount` | 返す値 |
// | --- | --- |
// | `0` 以上 | 引いた値 |
// | `0` より小さい | `0` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// finalPrice({ price: 1000, discount: 200 })
// → 800
// ```
//
// ## 3. `discountTotal`
//
// 値引き後の単価に個数を掛けて、全商品の合計を返します。
//
// ```ts
// discountTotal(
//   items: readonly (Discounted & { count: number })[],
// ):
//   { ok: true; value: number }
//   | { ok: false; error: string }
// ```
//
// | 各行の個数 `count` | 返す値 |
// | --- | --- |
// | すべて正の整数 | `ok` を `true` にし、`value` に合計を入れる |
// | 正の整数でないものがある | `ok` を `false` にし、`error` に最初の該当行を `"2行目"` の形で入れる |
//
// - 行番号は1から数えます。
//
// **条件**
//
// - 値引き後の単価は `finalPrice` で求める
//
// **例**
//
// ```ts
// discountTotal([
//   { price: 20, discount: 2, count: 3 },
//   { price: 10, discount: 30, count: 2 },
// ])
// → { ok: true, value: 54 }
// ```
//
// 復習 問11、問12、問14、03章Q04問16、03章Q05問15

export type Priced = { price: number };

// ここに型 Discounted と関数 finalPrice を書く
