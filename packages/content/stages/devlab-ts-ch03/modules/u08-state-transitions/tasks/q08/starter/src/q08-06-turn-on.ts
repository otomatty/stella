// 問6 消えている照明を明るさ 100 で点ける
//
// | 照明の状態 | 返す値 |
// | --- | --- |
// | 消えている（`"off"`） | 新しい `{ state: "on", brightness: 100 }` |
// | 点いている（`"on"`） | 受け取った照明をそのまま |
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
// turnOn({ state: "off" })
// → { state: "on", brightness: 100 }
// ```
//
// 復習 問2、問3、03章Q04問5

export type Light = { state: "off" } | { state: "on"; brightness: number };

export function turnOn() {}
