// 問14 種類を付けてログに残す
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. logText
//   引数: message（string）
//   引数: level?（"info" | "warn"）※ ログの種類。省略すると "info"
//   戻り値: string
//     大文字にした level を角かっこで囲み、半角スペースと message を続けた文字列
//   条件: 省略は ?? か === undefined で調べる
//   例: logText("起動", "warn") → "[WARN] 起動"
//
// 2. writeLog
//   引数: lines（string[]）
//   引数: message（string）
//   引数: level?（"info" | "warn"）※ 省略すると "info"
//   戻り値: void
//     整えたログを lines の末尾に1行追加する
//   条件:
//     - message の前後の空白を除く。空になったら何もしない
//     - logText で整えた行が直前の行と同じなら追加しない
//   例:
//     const lines: string[] = [];
//     writeLog(lines, " X ");
//     writeLog(lines, "X", "info");
//     lines → ["[INFO] X"]
//
// 復習 問1、問8、問10、05章Q02問14

export function logText() {}
