// 問2 閉まっているドアを開ける
//
// | ドアの状態 | 返す値 |
// | --- | --- |
// | 閉まっている（`"closed"`） | 新しい `{ state: "open" }` |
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
// openDoor({ state: "closed" })
// → { state: "open" }
// ```
//
// 復習 問1、03章Q02問1

export type Door = { state: "open" } | { state: "closed" } | { state: "locked"; key: string };

export function openDoor() {}
