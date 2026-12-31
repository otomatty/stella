// 問13 点数の高い方の優先度を返す
//
// 関数を2つ作り、どちらも同じファイルから `export` します。
//
// ## 1. `higherPriority`
//
// 2つの優先度のうち、点数が高い方を返します。
//
// | 点数 | 返す値 |
// | --- | --- |
// | `a` の方が高いか、同じ | `a` |
// | `b` の方が高い | `b` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `PRIORITY_POINTS` と `Priority` を使う
//
// **例**
//
// ```ts
// higherPriority("low", "middle")
// → "middle"
// ```
//
// ## 2. `highest`
//
// 一覧から、点数が最も高い優先度を返します。
//
// ```ts
// highest(items: readonly (Priority | null)[]): Priority | null
// ```
//
// | `null` 以外の候補 | 返す値 |
// | --- | --- |
// | ある | `higherPriority` で選んだ、点数が最も高い優先度 |
// | ない | `null` |
//
// **例**
//
// ```ts
// highest([null, "low", "high", "middle"])
// → "high"
// ```
//
// 復習 問5、問10、問12、03章Q01問17、03章Q03問11

export const PRIORITY_POINTS = { high: 3, middle: 2, low: 1 } as const;

export type Priority = keyof typeof PRIORITY_POINTS;

export function higherPriority() {}
