// 問9 照明の状態を「消灯」か「点灯」で返す
//
// | 照明の状態 | 返す値 |
// | --- | --- |
// | 消えている（`"off"`） | `"消灯"` |
// | 点いている（`"on"`） | `brightness` を入れた `"点灯（80%）"` の形の文字列 |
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
// lightText({ state: "on", brightness: 80 })
// → "点灯（80%）"
// ```
//
// 復習 問6、問8、03章Q04問9

export type Light = { state: "off" } | { state: "on"; brightness: number };

export function lightText() {}
