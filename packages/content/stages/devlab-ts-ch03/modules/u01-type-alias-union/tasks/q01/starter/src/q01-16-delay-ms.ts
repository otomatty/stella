// 問16 型 Delay（秒数の数値か "now"）を定義して export し、delayMs(delay: Delay) を書く。
// ミリ秒にして返す。"now" は 0
//     例: delayMs(1.5) → 1500
// 引数と戻り値に型注釈を付ける。
// 文字列のリテラル値と === で比較し、場合を分ける。
//
// 追加する関数も同じファイルから export します。
// waitBudget(delays: readonly Delay[], options: { maximum?: number }): number | "超過"
// 各待ち時間は0以上の秒数か now です。delayMs でミリ秒に換算して合計し、上限（ミリ秒）が指定され、
// かつ超えた場合だけ「超過」です。
// 例　waitBudget([1,"now",0.5],{maximum:1500}) → 1500
//
// 復習　問6、問14、問15、02章Q02問17、02章Q04問1
// ここに型 Delay と関数 delayMs を書く
