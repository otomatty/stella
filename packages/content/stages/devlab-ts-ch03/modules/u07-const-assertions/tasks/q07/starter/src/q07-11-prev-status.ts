// 問11 STATUSES の1つ前のステータスを返す
//
// 関数を2つ作り、どちらも同じファイルから `export` します。
//
// ## 1. `prevStatus`
//
// `STATUSES` の並びで、1つ前のステータスを返します。
//
// | 受け取るステータス | 返す値 |
// | --- | --- |
// | 先頭の `"todo"` | `"todo"` |
// | それ以外 | 1つ前のステータス |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `STATUSES` と `Status` を使う
//
// **例**
//
// ```ts
// prevStatus("done")
// → "doing"
// ```
//
// ## 2. `rewind`
//
// 指定の回数だけ前に戻ったステータスを返します。
//
// ```ts
// rewind(status: Status, steps: number): Status
// ```
//
// - `prevStatus` を使って1つずつ前に戻します。
// - 先頭まで戻ったら、そこで止めます。
// - 回数 `steps` は `0` 以上の整数です。
//
// **例**
//
// ```ts
// rewind("done", 1)
// → "doing"
// ```
//
// 復習 問3、問9、問10、03章Q02問9、03章Q03問3

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function prevStatus() {}
