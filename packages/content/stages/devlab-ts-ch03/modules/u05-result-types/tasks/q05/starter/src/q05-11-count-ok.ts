// 問11 成功の数を返す
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `countOk`
//
// 結果の配列から成功の件数を返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Result` 型を使う
// - `ok` で成功か失敗かを見分ける
//
// **例**
//
// ```ts
// countOk([
//   { ok: true, value: 1 },
//   { ok: false, error: "x" },
//   { ok: true, value: 2 },
// ])
// → 2
// ```
//
// ## 2. `successRate`
//
// 全体に占める成功の割合を、百分率で返します。
//
// ```ts
// successRate(results: readonly Result[]): number | null
// ```
//
// | `results` | 返す値 |
// | --- | --- |
// | 空の配列 | `null` |
// | 1件以上ある | 成功の割合を百分率にして、四捨五入した整数 |
//
// - 成功の件数は `countOk` で数えます。
//
// **例**
//
// ```ts
// successRate([
//   { ok: true, value: 0 },
//   { ok: false, error: "x" },
//   { ok: true, value: 1 },
// ])
// → 67
// ```
//
// 復習 問2、問3、問10、02章Q04問14、03章Q03問13

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function countOk() {}
