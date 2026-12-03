// 問15 ラベルの後ろに件数を「（◯件）」の形で付ける
// 引数: label（string。ラベル）、count（number。件数）
// 出力: label の後ろに全角のかっこで「（◯件）」を付けた文字列（string）。0 件でも省略しない
// 例:
//   labelWithCount("メッセージ", 3) → "メッセージ（3件）"
//   labelWithCount("通知", 0) → "通知（0件）"
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (string, number)、戻り値の型は string になる。
export function labelWithCount() {}
