// 問2 図形の名前を返す
//
// | `kind` | 返す値 |
// | --- | --- |
// | `"circle"` | `"円"` |
// | `"square"` | `"正方形"` |
// | `"rect"` | `"長方形"` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Shape` 型を使い、`kind` で場合を分ける
//
// **例**
//
// ```ts
// shapeName({ kind: "circle", radius: 1 })
// → "円"
// ```

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "rect"; width: number; height: number };

export function shapeName() {}
