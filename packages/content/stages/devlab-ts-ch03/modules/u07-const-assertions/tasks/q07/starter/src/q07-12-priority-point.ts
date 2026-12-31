// 問12 PRIORITY_POINTS から点数を返す
//
// 関数を2つ作り、どちらも同じファイルから `export` します。
//
// ## 1. `priorityPoint`
//
// 受け取った優先度に対応する点数を `PRIORITY_POINTS` から返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `PRIORITY_POINTS` と `Priority` を使う
//
// **例**
//
// ```ts
// priorityPoint("high")
// → 3
// ```
//
// ## 2. `priorityTotal`
//
// まだ完了していない項目の点数を合計して返します。
//
// ```ts
// priorityTotal(tasks: readonly { priority: Priority; done: boolean }[]): number
// ```
//
// - `done` が `false` の項目だけ、`priorityPoint` で点数を求めます。
//
// **例**
//
// ```ts
// priorityTotal([
//   { priority: "middle", done: false },
//   { priority: "high", done: true },
//   { priority: "low", done: false },
// ])
// → 3
// ```
//
// 復習 問2、問4、問9、02章Q08問1、03章Q02問8

export const PRIORITY_POINTS = { high: 3, middle: 2, low: 1 } as const;

export type Priority = keyof typeof PRIORITY_POINTS;

export function priorityPoint() {}
