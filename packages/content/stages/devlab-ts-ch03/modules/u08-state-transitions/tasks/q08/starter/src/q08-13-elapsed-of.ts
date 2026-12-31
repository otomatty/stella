// 問13 経過時間を返す
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `elapsedOf`
//
// | タイマーの状態 | 返す値 |
// | --- | --- |
// | 開始前（`"idle"`） | `0` |
// | 動作中（`"running"`） | `now - startedAt` |
// | 一時停止中（`"paused"`） | `elapsed` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Timer` 型を使う
// - `state` で状態を見分ける
//
// **例**
//
// ```ts
// elapsedOf({ state: "running", startedAt: 1000 }, 1800)
// → 800
// ```
//
// ## 2. `elapsedTotal`
//
// タイマーの一覧から、経過時間の合計を返します。
//
// ```ts
// elapsedTotal(timers: readonly (Timer | null)[], now: number): number
// ```
//
// - 未登録（`null`）は合計から除きます。
// - 登録されているタイマーの経過時間は `elapsedOf` で求めます。
// - 動作中と一時停止中のタイマーも合計に入れます。
//
// **例**
//
// ```ts
// elapsedTotal(
//   [null, { state: "idle" }, { state: "running", startedAt: 1 }, { state: "paused", elapsed: 4 }],
//   10,
// )
// → 13
// ```
//
// 復習 問8、問10、問12、03章Q03問13、03章Q04問16

export type Timer =
  | { state: "idle" }
  | { state: "running"; startedAt: number }
  | { state: "paused"; elapsed: number };

export function elapsedOf() {}
