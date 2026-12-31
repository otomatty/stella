// 問9 文字列が STATUSES のどれかなら true
//
// | 受け取る文字列 | 返す値 |
// | --- | --- |
// | `STATUSES` にある | `true` |
// | `STATUSES` にない | `false` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - `STATUSES.some` を使う。`includes` は引数の型が合いません
//
// **例**
//
// ```ts
// isStatus("doing")
// → true
// ```
//
// 復習 問1、問3、03章Q02問2

export const STATUSES = ["todo", "doing", "done"] as const;

export function isStatus() {}
