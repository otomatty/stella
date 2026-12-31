// 問12 タイマーをリセットし、リセット前の経過時間も取り出す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Timer 型は定義済み（state でタイマーの状態を見分ける）。
//
// 1. resetTimer
//   引数: timer（Timer）
//   戻り値: Timer
//     state が "idle" → 引数の timer をそのまま（同じオブジェクト）返す
//     それ以外 → { state: "idle" }
//   条件: timer は変更せず、状態が変わるときは新しいオブジェクトを返す
//   例: resetTimer({ state: "paused", elapsed: 300 }) → { state: "idle" }
//
// 2. stopAndRead
//   引数: timer（Timer）
//   引数: now（number）※ 0以上の整数。開始時刻がある場合はその時刻以降
//   戻り値: [Timer, number]
//     1番目 → resetTimer の結果
//     2番目 → リセット前の経過時間
//       state が "idle" → 0
//       state が "paused" → elapsed
//       state が "running" → now から startedAt を引いた値
//   例: stopAndRead({ state: "running", startedAt: 20 }, 75) → [{ state: "idle" }, 55]
//
// 復習 問7、問10、問11、03章Q03問9、03章Q04問14

export type Timer =
  | { state: "idle" }
  | { state: "running"; startedAt: number }
  | { state: "paused"; elapsed: number };

export function resetTimer() {}
