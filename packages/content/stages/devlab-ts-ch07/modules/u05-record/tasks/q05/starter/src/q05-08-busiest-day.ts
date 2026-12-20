// 問8 予定がいちばん多い曜日を返す。同じなら mon、tue… の順で先の方
//     例: busiestDay(schedule) → "wed"
// 引数と戻り値に型注釈を付けます。
// 予定表の型には Record<Weekday, string[]> を使います。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// busiestDay（Record）。関数は function で宣言します。
//
// 復習 問6、問7、07章Q02問15

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri";

export function busiestDay() {}
