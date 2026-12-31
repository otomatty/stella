// 問7 金曜日かどうかを調べ、一覧での出現回数を数える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Weekday 型は定義済み。
//
// 1. isFriday
//   引数: day（Weekday）
//   戻り値: boolean
//     day が "金" → true
//     それ以外 → false
//   例: isFriday("金") → true
//
// 2. fridayCount
//   引数: days（readonly Weekday[]）
//   戻り値: number
//     isFriday が true になる要素の数。空の配列なら 0
//   例: fridayCount(["金", "月", "金"]) → 2
//   例: fridayCount([]) → 0
//
// 復習 問5、問6、02章Q04問7、03章Q01問12

export type Weekday = "月" | "火" | "水" | "木" | "金";

export function isFriday() {}
