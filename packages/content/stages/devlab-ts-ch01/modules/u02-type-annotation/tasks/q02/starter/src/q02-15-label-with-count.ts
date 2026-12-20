// 問15 ラベルの後ろに件数を「（◯件）」の形で付ける
// 引数: label（string。ラベル）、count（number。件数）
// 出力: label の後ろに全角のかっこで「（◯件）」を付けた文字列（string）。0 件でも省略しない
// 例:
//   labelWithCount("メッセージ", 3) → "メッセージ（3件）"
//   labelWithCount("通知", 0) → "通知（0件）"
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (string, number)、戻り値の型は string になる。
//
// 追加する関数も同じファイルから export します。
// remainingLabel(label: string, total: number, done: number): string
// 合計と完了数は0以上の整数です。残り件数を求め、負になる場合は0とします。
// labelWithCount の結果に、残りが0のときだけ「・完了」を付けます。
// 例 remainingLabel("課題",12,7) → "課題（5件）"
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習 問1、問6、問13、01章Q01問15

export function labelWithCount() {}
