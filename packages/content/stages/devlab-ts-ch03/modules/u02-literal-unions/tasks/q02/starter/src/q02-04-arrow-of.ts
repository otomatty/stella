// 問4 向きを矢印にする
//
// | 受け取る向き | 返す文字列 |
// | --- | --- |
// | `"up"` | `"↑"` |
// | `"down"` | `"↓"` |
// | `"left"` | `"←"` |
// | `"right"` | `"→"` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Direction` 型を使う
//
// **例**
//
// ```ts
// arrowOf("left")
// → "←"
// ```
//
// 復習 問1、問3、01章Q07問9

export type Direction = "up" | "down" | "left" | "right";

export function arrowOf() {}
