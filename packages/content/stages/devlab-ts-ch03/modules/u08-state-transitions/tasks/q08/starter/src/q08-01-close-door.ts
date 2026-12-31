// 問1 開いているドアを閉める
//
// 閉める操作をしたあとのドアを返します。
//
// （図は Web の問題ページにあります）
//
// | ドアの状態 | 返す値 |
// | --- | --- |
// | 開いている（`"open"`） | 新しい `{ state: "closed" }` |
// | 閉まっている（`"closed"`） | 受け取ったドアをそのまま |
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
// closeDoor({ state: "open" })
// → { state: "closed" }
// ```

export type Door = { state: "open" } | { state: "closed" } | { state: "locked"; key: string };

export function closeDoor() {}
