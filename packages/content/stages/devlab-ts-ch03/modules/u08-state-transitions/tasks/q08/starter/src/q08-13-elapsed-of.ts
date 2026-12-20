// 問13 経過時間を返す。idle は 0、running は now - startedAt、paused は elapsed
//     例: elapsedOf({ state: "running", startedAt: 1000 }, 1800) → 800
// 引数と戻り値に型注釈を付ける。
// 定義済みの Timer 型を使い、state で状態を見分ける。
//
// 追加する関数も同じファイルから export します。
// elapsedTotal(timers: readonly (Timer | null)[], now: number): number
// 未登録の null を除き、elapsedOf を使って経過時間を合計します。再生中と一時停止中のどちらも対象です。
// 例 elapsedTotal([null,{state:"idle"},{state:"running",startedAt:1},{state:"paused",elapsed:4}],10) → 13
//
// 復習 問8、問10、問12、03章Q03問13、03章Q04問16

export type Timer =
  | { state: "idle" }
  | { state: "running"; startedAt: number }
  | { state: "paused"; elapsed: number };

export function elapsedOf() {}
