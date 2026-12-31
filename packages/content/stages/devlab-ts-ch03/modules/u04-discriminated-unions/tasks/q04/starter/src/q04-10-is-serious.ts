// 問10 重要なお知らせを選んで本文を並べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Notice 型は定義済み。
//
// 型 Notice
//   type で情報、注意、エラーを見分ける。
//
// 1. isSerious
//   引数: notice（Notice）
//   戻り値: boolean
//     type が "error" → true
//     type が "warning" で level が 3 以上 → true
//     それ以外（level が 3 未満の警告や "info"） → false
//   例: isSerious({ type: "warning", message: "x", level: 3 }) → true
//
// 2. attention
//   引数: notices（readonly Notice[]）
//   戻り値: string[]
//     重要なお知らせの本文を入力順に並べた配列。該当がなければ []
//   条件:
//     - 重要かどうかは isSerious で確かめる
//     - 本文の前後の空白を除く
//   例:
//     notices: [
//       { type: "warning", level: 2, message: "軽" },
//       { type: "error", code: 0, message: " 重大 " },
//       { type: "warning", level: 3, message: "中" },
//     ]
//     結果: ["重大", "中"]
//
// 復習 問7、問9、03章Q01問12、03章Q02問17

export type Notice =
  | { type: "info"; message: string }
  | { type: "warning"; message: string; level: number }
  | { type: "error"; message: string; code: number };

export function isSerious() {}
