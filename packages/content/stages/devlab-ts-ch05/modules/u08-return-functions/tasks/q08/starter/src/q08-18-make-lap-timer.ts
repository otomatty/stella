// 問18 時刻 t（ミリ秒）を受け取り、前回呼んだときの t との差を返す関数を返す。1回目は t をそのまま返す
//     例: const lap = makeLapTimer(); lap(1000) → 1000、lap(1500) → 500
// 戻り値の型は () => number や (x: number) => number のように書いてください。
// 外側の関数に状態を持たせ、返す関数から読み書きしてください。
//
// 追加する関数も同じファイルから export します。
// lapLog({ unit="ms", min=0 }: {unit?: string; min?: number}): (t: number) => string[]
// makeLapTimer で前回からの差を測り、min 以上の差だけを単位付きで記録して一覧のコピーを返します。
// 対象外でも前回時刻は更新します。時刻は0以上で減りません。
//
// 復習 問11、問16、問17、05章Q02問18、05章Q04問11、05章Q06問4

export function makeLapTimer() {}
