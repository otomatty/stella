// 問10 タイマーを開始または再開する
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Timer 型は定義済み（state でタイマーの状態を見分ける）。
//
// startTimer
//   引数: timer（Timer）
//   引数: now（number）※ 現在の時刻
//   戻り値: Timer
//     state が "idle" → { state: "running", startedAt: now }
//     state が "paused" → { state: "running", startedAt: now - timer.elapsed }
//     state が "running" → 引数の timer をそのまま（同じオブジェクト）返す
//   条件: timer は変更せず、状態が変わるときは新しいオブジェクトを返す
//   例: startTimer({ state: "paused", elapsed: 300 }, 1000) → { state: "running", startedAt: 700 }
//   （図は Web の問題ページにあります）
//
// 復習 問2、問8、03章Q04問14

export type Timer =
  | { state: "idle" }
  | { state: "running"; startedAt: number }
  | { state: "paused"; elapsed: number };

export function startTimer() {}
