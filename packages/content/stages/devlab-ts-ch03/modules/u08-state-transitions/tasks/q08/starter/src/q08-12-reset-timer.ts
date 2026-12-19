// 問12 どの状態からでも idle に戻す
//     例: resetTimer({ state: "paused", elapsed: 300 }) → { state: "idle" }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Timer 型を使い、state で状態を見分ける。
// 状態を変えるときは、元のオブジェクトを変更せず、新しいオブジェクトを返す。
// すでにその状態なら、受け取ったオブジェクトをそのまま返す。
//
// 追加する関数も同じファイルから export します。
// stopAndRead(timer: Timer, now: number): [Timer, number]
// 時刻は0以上の整数で開始時刻以降です。経過時間は idle なら0、paused は elapsed、
// running は now と startedAt の差です。resetTimer の結果と、リセット前の経過時間を順に返します。
// 例　stopAndRead({state:"running",startedAt:20},75) → [{state:"idle"},55]
//
// 復習　問7、問10、問11、03章Q03問9、03章Q04問14

export type Timer =
  | { state: "idle" }
  | { state: "running"; startedAt: number }
  | { state: "paused"; elapsed: number };

export function resetTimer() {}
