// 問1 面積を返す
//
// 図形の種類に合った面積を返します。
//
// （図は Web の問題ページにあります）
//
// | `kind` | 寸法 | 返す値 |
// | --- | --- | --- |
// | `"circle"` | 半径 `radius` | `Math.PI` × 半径 × 半径 |
// | `"square"` | 1辺の長さ `size` | 正方形の面積 |
// | `"rect"` | 幅 `width` と高さ `height` | 長方形の面積 |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Shape` 型を使い、`kind` で場合を分ける
//
// **例**
//
// ```ts
// shapeArea({ kind: "circle", radius: 1 })
// → Math.PI
// ```
//
// ```ts
// shapeArea({ kind: "square", size: 3 })
// → 9
// ```
//
// ```ts
// shapeArea({ kind: "rect", width: 2, height: 5 })
// → 10
// ```

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "rect"; width: number; height: number };

export function shapeArea() {}
