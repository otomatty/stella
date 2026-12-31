// 問15 STATUSES をコピーした、書き換えられる配列を返す
//
// 関数を2つ作り、どちらも同じファイルから `export` します。
//
// ## 1. `allStatuses`
//
// `STATUSES` をコピーし、書き換えられる配列を返します。
//
// **条件**
//
// - 戻り値に型注釈を付ける
// - 定義済みの `STATUSES` と `Status` を使う
//
// **例**
//
// ```ts
// allStatuses()
// → ["todo", "doing", "done"]
// ```
//
// ## 2. `unusedStatuses`
//
// 使われていないステータスの配列を返します。
//
// ```ts
// unusedStatuses(used: readonly Status[]): Status[]
// ```
//
// - `allStatuses` が返す配列から、`used` にあるステータスを除きます。
// - 残ったステータスは、元の定数の順で返します。
//
// **例**
//
// ```ts
// unusedStatuses(["doing", "doing"])
// → ["todo", "done"]
// ```
//
// 復習 問10、問11、問14、02章Q05問13、03章Q02問17

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function allStatuses() {}
