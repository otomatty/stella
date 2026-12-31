// 問3 up か down なら true
//
// | 受け取る向き | 返す値 |
// | --- | --- |
// | `"up"` または `"down"` | `true` |
// | それ以外 | `false` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Direction` 型を使う
//
// **例**
//
// ```ts
// isVertical("down")
// → true
// ```
//
// 復習 問1、問2、01章Q06問9

export type Direction = "up" | "down" | "left" | "right";

export function isVertical() {}
