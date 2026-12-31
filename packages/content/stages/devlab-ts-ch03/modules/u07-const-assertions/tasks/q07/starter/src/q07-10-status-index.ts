// 問10 STATUSES の何番目かを返す
//
// 関数を2つ作り、どちらも同じファイルから `export` します。
//
// ## 1. `statusIndex`
//
// `STATUSES` の中で、受け取ったステータスがある位置を返します。位置は `0` から数えます。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `STATUSES` と `Status` を使う
//
// **例**
//
// ```ts
// statusIndex("done")
// → 2
// ```
//
// ## 2. `byStatus`
//
// ステータスを、その位置と組にして返します。
//
// ```ts
// byStatus(items: readonly Status[]): [number, Status][]
// ```
//
// 1. `statusIndex` で求めた位置を先に、ステータスを後に置いて組にします。
// 2. 位置の小さい順に並べます。
//
// - 元の配列は変更しません。
//
// **例**
//
// ```ts
// byStatus(["done", "todo", "doing", "todo"])
// → [[0, "todo"], [0, "todo"], [1, "doing"], [2, "done"]]
// ```
//
// 復習 問3、問9、02章Q06問20、03章Q02問17

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function statusIndex() {}
