// 問15 ラベルに件数や完了の印を付ける
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. labelWithCount
//   引数: label（string）※ ラベル
//   引数: count（number）※ 件数
//   戻り値: string
//     ラベルと件数を "メッセージ（3件）" の形で返す
//   条件:
//     - かっこは全角にする
//     - 0件でも表示し、4桁以上でもカンマで区切らない
//   例: labelWithCount("メッセージ", 3) → "メッセージ（3件）"
//   例: labelWithCount("通知", 0) → "通知（0件）"
//
// 2. remainingLabel
//   引数: label（string）※ ラベル
//   引数: total（number）※ 合計件数。0以上の整数
//   引数: done（number）※ 完了件数。0以上の整数
//   戻り値: string
//     残りが1件以上 → "課題（5件）" の形
//     残りが0件 → "課題（0件）・完了" の形
//   条件:
//     - 残り件数は合計件数から完了件数を引いた数
//     - 完了件数が合計を超える場合も残りは0件
//     - ラベルと残り件数の表示には labelWithCount を使う
//   例: remainingLabel("課題", 12, 7) → "課題（5件）"
//   例: remainingLabel("提出", 1, 3) → "提出（0件）・完了"
//
// 復習 問1、問6、問13、01章Q01問15

export function labelWithCount() {}
