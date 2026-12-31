// 問2 前後の空白を取り除いて小文字にし、Direction のどれかならそれを返す
//
// | 小文字にした結果 | 返す値 |
// | --- | --- |
// | `Direction` に含まれる | その向き |
// | それ以外 | `undefined` |
//
// 1. 文字列の前後の空白を取り除きます。
// 2. 残った文字を小文字にします。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Direction` 型を使う
//
// **例**
//
// ```ts
// parseDirection(" UP ")
// → "up"
// ```
//
// 復習 問1、01章Q05問9

export type Direction = "up" | "down" | "left" | "right";

export function parseDirection() {}
