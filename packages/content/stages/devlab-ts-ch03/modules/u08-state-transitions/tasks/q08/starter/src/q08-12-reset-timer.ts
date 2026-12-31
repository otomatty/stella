// 問12 どの状態からでも idle に戻す
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `resetTimer`
//
// リセットしたあとのタイマーを返します。
//
// | タイマーの状態 | 返す値 |
// | --- | --- |
// | すでに `"idle"` | 受け取ったタイマーをそのまま |
// | それ以外 | 新しい `{ state: "idle" }` |
//
// - 元のオブジェクトは変更しません。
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
// resetTimer({ state: "paused", elapsed: 300 })
// → { state: "idle" }
// ```
//
// ## 2. `stopAndRead`
//
// `resetTimer` の結果と、リセット前の経過時間をこの順で返します。
//
// ```ts
// stopAndRead(timer: Timer, now: number): [Timer, number]
// ```
//
// | タイマーの状態 | リセット前の経過時間 |
// | --- | --- |
// | `"idle"` | `0` |
// | `"paused"` | `elapsed` |
// | `"running"` | `now - startedAt` |
//
// - 時刻は `0` 以上の整数です。
// - `now` は開始時刻と同じか、それよりあとです。
//
// **例**
//
// ```ts
// stopAndRead({ state: "running", startedAt: 20 }, 75)
// → [{ state: "idle" }, 55]
// ```
//
// 復習 問7、問10、問11、03章Q03問9、03章Q04問14

export type Timer =
  | { state: "idle" }
  | { state: "running"; startedAt: number }
  | { state: "paused"; elapsed: number };

export function resetTimer() {}
