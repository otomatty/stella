// 問18 値が2つともあるか調べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. bothPresent
//   引数: a（string | null）
//   引数: b（string | null）
//   戻り値: boolean
//     どちらも null でない → true
//     それ以外 → false
//   条件: === null か !== null で調べる
//
// 2. contactStatus
//   引数: rows（readonly [string | null, string | null][]）※ [メール, 電話] の組の配列
//   戻り値: ("両方" | "片方" | "なし")[]
//     bothPresent が true → "両方"
//     どちらも null → "なし"
//     片方だけ null → "片方"
//   例:
//     rows: [[null, null], ["a", null], ["", ""]]
//     結果: ["なし", "片方", "両方"]
//   （図は Web の問題ページにあります）
//
// 復習 問8、問12、問17、02章Q06問17、03章Q02問17

export function bothPresent() {}
