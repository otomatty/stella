// 問1 右に90度回った向きを返す
//
// 受け取った向きに応じて、次の値を返します。
//
// （図は Web の問題ページにあります）
//
// | 受け取る向き | 返す向き |
// | --- | --- |
// | `"up"` | `"right"` |
// | `"right"` | `"down"` |
// | `"down"` | `"left"` |
// | `"left"` | `"up"` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Direction` 型を使う
//
// **例**
//
// ```ts
// turnRight("up")
// → "right"
// ```

export type Direction = "up" | "down" | "left" | "right";

export function turnRight() {}
