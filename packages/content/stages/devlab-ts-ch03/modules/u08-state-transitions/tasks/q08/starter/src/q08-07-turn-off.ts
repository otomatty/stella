// 問7 照明を消す
//
// | 照明の状態 | 返す値 |
// | --- | --- |
// | 点いている（`"on"`） | 新しい `{ state: "off" }` |
// | 消えている（`"off"`） | 受け取った照明をそのまま |
//
// - 元のオブジェクトは変更しません。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Light` 型を使う
// - `state` で状態を見分ける
//
// **例**
//
// ```ts
// turnOff({ state: "on", brightness: 40 })
// → { state: "off" }
// ```
//
// 復習 問1、問6、03章Q04問5

export type Light = { state: "off" } | { state: "on"; brightness: number };

export function turnOff() {}
