// 問5 土日を飛ばして次の平日を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Weekday 型は定義済み。
//
// nextWeekday
//   引数: day（Weekday）
//   戻り値: Weekday
//     day が "月" → "火"
//     day が "火" → "水"
//     day が "水" → "木"
//     day が "木" → "金"
//     day が "金" → "月"
//   例: nextWeekday("金") → "月"
//
// 復習 問1、問4、01章Q07問5

export type Weekday = "月" | "火" | "水" | "木" | "金";

export function nextWeekday() {}
