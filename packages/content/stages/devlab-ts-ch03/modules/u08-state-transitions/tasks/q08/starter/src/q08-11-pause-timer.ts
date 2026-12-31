// 問11 動いているタイマーを止める
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `pauseTimer`
//
// 一時停止の操作をしたあとのタイマーを返します。
//
// | タイマーの状態 | 返す値 |
// | --- | --- |
// | 動作中（`"running"`） | `elapsed` を `now - startedAt` にした、新しい `"paused"` のタイマー |
// | それ以外 | 受け取ったタイマーをそのまま |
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
// pauseTimer({ state: "running", startedAt: 1000 }, 1500)
// → { state: "paused", elapsed: 500 }
// ```
//
// ## 2. `safePause`
//
// 一時停止できるかを確かめ、操作の結果を返します。
//
// ```ts
// safePause(
//   timer: Timer,
//   now: number,
// ): { ok: true; timer: Timer } | { ok: false; error: string }
// ```
//
// 1. 動作中でなければ `{ ok: false, error: "停止中" }` を返します。
// 2. `now` が開始時刻より前なら `{ ok: false, error: "時刻エラー" }` を返します。
// 3. それ以外は `ok` を `true` にし、`pauseTimer` の結果を `timer` に入れて返します。
//
// **例**
//
// ```ts
// safePause({ state: "running", startedAt: 5 }, 5)
// → { ok: true, timer: { state: "paused", elapsed: 0 } }
// ```
//
// 復習 問4、問8、問10、03章Q04問5、03章Q05問15

export type Timer =
  | { state: "idle" }
  | { state: "running"; startedAt: number }
  | { state: "paused"; elapsed: number };

export function pauseTimer() {}
