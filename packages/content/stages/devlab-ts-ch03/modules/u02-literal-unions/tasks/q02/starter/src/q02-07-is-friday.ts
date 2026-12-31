// 問7 金なら true
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `isFriday`
//
// 受け取った曜日が `"金"` なら `true`、それ以外は `false` を返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Weekday` 型を使う
//
// **例**
//
// ```ts
// isFriday("金")
// → true
// ```
//
// ## 2. `fridayCount`
//
// 曜日の一覧に金曜日が何回出てくるかを返します。
//
// ```ts
// fridayCount(days: readonly Weekday[]): number
// ```
//
// **条件**
//
// - 金曜日かどうかは `isFriday` で確かめる
//
// **例**
//
// ```ts
// fridayCount(["金", "月", "金"])
// → 2
// ```
//
// 復習 問5、問6、02章Q04問7、03章Q01問12

export type Weekday = "月" | "火" | "水" | "木" | "金";

export function isFriday() {}
