// 問3 閉まっているドアに鍵 key をかける
//
// | ドアの状態 | 返す値 |
// | --- | --- |
// | 閉まっている（`"closed"`） | 渡された鍵 `key` を持つ、新しい `"locked"` のドア |
// | 開いている（`"open"`） | 受け取ったドアをそのまま |
// | 鍵がかかっている（`"locked"`） | 受け取ったドアをそのまま |
//
// - 元のオブジェクトは変更しません。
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
// lockDoor({ state: "closed" }, "A")
// → { state: "locked", key: "A" }
// ```
//
// 復習 問1、問2、03章Q04問5

export type Door = { state: "open" } | { state: "closed" } | { state: "locked"; key: string };

export function lockDoor() {}
