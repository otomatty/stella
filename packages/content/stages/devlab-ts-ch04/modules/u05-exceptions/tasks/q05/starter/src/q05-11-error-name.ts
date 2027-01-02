// 問11 例外の名前とメッセージを表示用にまとめる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. errorName
//   引数: error（unknown）
//   戻り値: string
//     Error の仲間 → name（"Error"、"RangeError" など）
//     それ以外 → "Unknown"
//   条件: instanceof Error で確かめる
//   例: errorName(new RangeError("x")) → "RangeError"
//
// 2. diagnose
//   引数: error（unknown）
//   戻り値: string
//     Error の仲間 → "RangeError: 範囲" の形
//     それ以外 → "Unknown: null" の形
//   条件:
//     - 先頭には errorName の結果を使い、": " で後ろの文とつなぐ
//     - 後ろの文は Error の message、または String(error)
//   例: diagnose(new RangeError("範囲")) → "RangeError: 範囲"
//   例: diagnose(null) → "Unknown: null"
//
// 復習 問5、問8、問10、03章Q04問16、04章Q01問3

export function errorName() {}
