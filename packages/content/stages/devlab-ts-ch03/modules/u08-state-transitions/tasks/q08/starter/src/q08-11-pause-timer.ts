// 問11 動いているタイマーを一時停止する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Timer 型は定義済み（state でタイマーの状態を見分ける）。
//
// 1. pauseTimer
//   引数: timer（Timer）
//   引数: now（number）※ 現在の時刻
//   戻り値: Timer
//     state が "running" → state が "paused" で、elapsed は now から startedAt を引いた値
//     それ以外 → timer をそのまま返す
//   条件: timer は変更せず、状態が変わるときは新しいオブジェクトを返す
//   例: pauseTimer({ state: "running", startedAt: 5 }, 8) → { state: "paused", elapsed: 3 }
//
// 2. safePause
//   引数: timer（Timer）
//   引数: now（number）※ 現在の時刻
//   戻り値: { ok: true; timer: Timer } | { ok: false; error: string }
//     state が "running" 以外 → { ok: false, error: "停止中" }
//     now が startedAt より前 → { ok: false, error: "時刻エラー" }
//     それ以外 → 成功。timer に一時停止の結果を入れる
//   条件: 成功時は pauseTimer を使う
//   例:
//     timer: { state: "running", startedAt: 5 }
//     now: 5
//     結果: { ok: true, timer: { state: "paused", elapsed: 0 } }
//
// 復習 問4、問8、問10、03章Q04問5、03章Q05問15

export type Timer =
  | { state: "idle" }
  | { state: "running"; startedAt: number }
  | { state: "paused"; elapsed: number };

export function pauseTimer() {}
