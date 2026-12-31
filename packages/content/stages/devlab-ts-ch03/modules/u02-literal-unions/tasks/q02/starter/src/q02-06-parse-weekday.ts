// 問6 文字列の先頭から平日の曜日を読み取る
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Weekday 型は定義済み。
//
// parseWeekday
//   引数: text（string）
//   戻り値: Weekday | undefined
//     最初の1文字が "月"、"火"、"水"、"木"、"金" のどれか → その文字
//     それ以外（空文字も含む） → undefined
//   条件: 前後の空白は除かず、先頭の1文字だけを見る
//   例: parseWeekday("水曜日") → "水"
//   例: parseWeekday(" 水") → undefined
//
// 復習 問2、問5、01章Q05問3

export type Weekday = "月" | "火" | "水" | "木" | "金";

export function parseWeekday() {}
