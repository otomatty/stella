// 問5 大きさを k 倍した、新しい図形を返す
//
// | `kind` | `k` 倍する寸法 |
// | --- | --- |
// | `"circle"` | 半径 `radius` |
// | `"square"` | 1辺の長さ `size` |
// | `"rect"` | 幅 `width` と高さ `height` |
//
// - 図形の種類は変えません。
// - 受け取った図形は変更しません。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Shape` 型を使い、`kind` で場合を分ける
//
// **例**
//
// ```ts
// scaleShape({ kind: "square", size: 3 }, 2)
// → { kind: "square", size: 6 }
// ```
//
// 復習 問1、問3、02章Q03問2

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "rect"; width: number; height: number };

export function scaleShape() {}
