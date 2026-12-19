// 問11 動いているタイマーを止める。elapsed は now - startedAt。running でなければそのまま
//     例: pauseTimer({ state: "running", startedAt: 1000 }, 1500) → { state: "paused", elapsed: 500 }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Timer 型を使い、state で状態を見分ける。
// 状態を変えるときは、元のオブジェクトを変更せず、新しいオブジェクトを返す。
//
// 追加する関数も同じファイルから export します。
// safePause(timer: Timer, now: number): { ok: true; timer: Timer } | { ok: false; error: string }
// 動作中でなければ「停止中」、動作中でも now が開始より前なら「時刻エラー」で失敗します。
// ほかは pauseTimer の結果で成功です。
// 例　safePause({state:"running",startedAt:5},5) → {ok:true,timer:{state:"paused",elapsed:0}}
//
// 復習　問4、問8、問10、03章Q04問5、03章Q05問15

export type Timer =
  | { state: "idle" }
  | { state: "running"; startedAt: number }
  | { state: "paused"; elapsed: number };

export function pauseTimer() {}
