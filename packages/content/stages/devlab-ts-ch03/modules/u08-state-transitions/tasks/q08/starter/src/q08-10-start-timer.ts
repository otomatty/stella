// 問10 タイマーを動かす
//
// 開始や再開の操作をしたあとのタイマーを返します。
//
// （図は Web の問題ページにあります）
//
// | タイマーの状態 | 返す値 |
// | --- | --- |
// | 開始前（`"idle"`） | `startedAt` を今の時刻 `now` にした、新しい `"running"` のタイマー |
// | 一時停止中（`"paused"`） | `startedAt` を `now - elapsed` にした、新しい `"running"` のタイマー |
// | 動作中（`"running"`） | 受け取ったタイマーをそのまま |
//
// - 再開するときは、停止するまでに進んだ時間 `elapsed` を今の時刻から引きます。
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
// startTimer({ state: "idle" }, 1000)
// → { state: "running", startedAt: 1000 }
// ```
//
// ```ts
// startTimer({ state: "paused", elapsed: 300 }, 1000)
// → { state: "running", startedAt: 700 }
// ```
//
// 復習 問2、問8、03章Q04問14

export type Timer =
  | { state: "idle" }
  | { state: "running"; startedAt: number }
  | { state: "paused"; elapsed: number };

export function startTimer() {}
