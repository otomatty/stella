// 問4 鍵のかかったドアを、同じ鍵 key なら開錠して closed にする
//
// 鍵を開ける操作をしたあとのドアを返します。
//
// （図は Web の問題ページにあります）
//
// | ドアと鍵 | 返す値 |
// | --- | --- |
// | `"locked"` で、渡された鍵がドアの `key` と同じ | 新しい `{ state: "closed" }` |
// | `"locked"` で、渡された鍵がドアの `key` と違う | 受け取ったドアをそのまま |
// | 鍵がかかっていない | 受け取ったドアをそのまま |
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
// unlockDoor({ state: "locked", key: "A" }, "A")
// → { state: "closed" }
// ```
//
// 復習 問2、問3、03章Q04問8

export type Door = { state: "open" } | { state: "closed" } | { state: "locked"; key: string };

export function unlockDoor() {}
