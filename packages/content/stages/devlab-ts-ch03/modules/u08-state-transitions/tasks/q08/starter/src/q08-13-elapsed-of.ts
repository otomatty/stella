// 問13 タイマーの経過時間とその合計を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Timer 型は定義済み（state でタイマーの状態を見分ける）。
//
// 1. elapsedOf
//   引数: timer（Timer）
//   引数: now（number）※ 現在の時刻
//   戻り値: number
//     state が "idle" → 0
//     state が "running" → now から startedAt を引いた値
//     state が "paused" → elapsed
//   例: elapsedOf({ state: "running", startedAt: 1000 }, 1800) → 800
//
// 2. elapsedTotal
//   引数: timers（readonly (Timer | null)[]）※ null は未登録
//   引数: now（number）※ 現在の時刻
//   戻り値: number
//     経過時間の合計。配列が空か、すべて null なら 0
//   条件: null を除き、状態にかかわらず elapsedOf で各経過時間を求める
//   例: elapsedTotal([null, { state: "paused", elapsed: 4 }], 10) → 4
//
// 復習 問8、問10、問12、03章Q03問13、03章Q04問16

export type Timer =
  | { state: "idle" }
  | { state: "running"; startedAt: number }
  | { state: "paused"; elapsed: number };

export function elapsedOf() {}
