// 問5 ドアの状態を「開いている」「閉まっている」「鍵がかかっている」で返す
//
// | ドアの状態 | 返す値 |
// | --- | --- |
// | `"open"` | `"開いている"` |
// | `"closed"` | `"閉まっている"` |
// | `"locked"` | `"鍵がかかっている"` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Door` 型を使う
// - `state` で状態を見分ける
//
// **例**
//
// ```ts
// doorText({ state: "locked", key: "A" })
// → "鍵がかかっている"
// ```
//
// 復習 問3、問4、03章Q04問9

export type Door = { state: "open" } | { state: "closed" } | { state: "locked"; key: string };

export function doorText() {}
