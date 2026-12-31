// 問題
//
// 型を1つと関数を3つ作り、すべて同じファイルから export します。
//
// **2と3の条件**
//
// - `switch` を使うときは、すべての `kind` の `case` を書く（`switch` は04章で詳しく扱います）
//
// ## 1. `Shape`
//
// 3種類の図形を表す型を定義します。
//
// | 図形 | `kind` | ほかのプロパティ |
// | --- | --- | --- |
// | 円 | `"circle"` | 半径 `radius: number` |
// | 長方形 | `"rect"` | 幅 `width: number` と高さ `height: number` |
// | 三角形 | `"triangle"` | 底辺 `base: number` と高さ `height: number` |
//
// **条件**
//
// - 3種類をユニオン型にし、`kind` で図形を見分けられるようにする
//
// ## 2. `area`
//
// 図形の面積を返します。
//
// | `kind` | 返す値 |
// | --- | --- |
// | `"circle"` | `Math.PI` × 半径 × 半径 |
// | `"rect"` | 長方形の面積 |
// | `"triangle"` | 底辺 × 高さ ÷ `2` |
//
// **例**
//
// ```ts
// area({ kind: "triangle", base: 2, height: 3 })
// → 3
// ```
//
// ```ts
// area({ kind: "circle", radius: 1 })
// → Math.PI
// ```
//
// ## 3. `describeShape`
//
// 図形の名前と寸法を表示する文字列を返します。
//
// | `kind` | 表示に入れる寸法 |
// | --- | --- |
// | `"circle"` | 半径 `radius` |
// | `"rect"` | 幅 `width` と高さ `height` |
// | `"triangle"` | 底辺 `base` と高さ `height` |
//
// - 寸法は全角のかっこで囲みます。
// - `半径`、`底辺`、`高さ` と、その直後の数値の間には半角スペースを1つ入れます。
// - 長方形の寸法は、幅と高さを `" × "` でつなぎます。`×` の両側は半角スペースです。
// - 三角形の底辺と高さの表示は `"・"` でつなぎます。
//
// **例**
//
// ```ts
// describeShape({ kind: "circle", radius: 2 })
// → "円（半径 2）"
// ```
//
// ```ts
// describeShape({ kind: "rect", width: 3, height: 4 })
// → "長方形（3 × 4）"
// ```
//
// ```ts
// describeShape({ kind: "triangle", base: 3, height: 4 })
// → "三角形（底辺 3・高さ 4）"
// ```
//
// ## 4. `largestShape`
//
// 指定した面積以上の図形から、面積がいちばん大きいものを1つ選んで返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// largestShape(
//   shapes: readonly (Shape | null)[],
//   minimum: number,
// ): { label: string; area: number } | null
// ```
//
// 1. 測定なし（`null`）を除きます。
// 2. `area` で面積を求め、`minimum` より小さい図形を除きます。
// 3. 残った中で、面積がいちばん大きい図形を選びます。同じ面積なら先に現れた方を選びます。
// 4. 図形が1つも残らなければ `null` を返します。
//
// - `label` には、選んだ図形を `describeShape` で表示した文字列を入れます。
// - `area` には、面積を比べたあとで四捨五入し、小数第1位までにした値を入れます。
//
// **例**
//
// ```ts
// largestShape([
//   null,
//   { kind: "triangle", base: 2, height: 3 },
//   { kind: "circle", radius: 1 },
// ], 3)
// → { label: "円（半径 1）", area: 3.1 }
// ```
//
// 復習 問1、問5、問20、03章Q01問14、03章Q02問17、03章Q03問13

export type Shape = unknown;

export function area() {}

export function describeShape() {}
