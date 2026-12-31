// 問13 成功の value だけを合計する
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `sumOk`
//
// 結果の配列から、成功の `value` だけを足した数値を返します。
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
// sumOk([
//   { ok: true, value: 1 },
//   { ok: false, error: "x" },
//   { ok: true, value: 2 },
// ])
// → 3
// ```
//
// ## 2. `averageOk`
//
// 成功した値の平均を、成功の結果に入れて返します。
//
// ```ts
// averageOk(results: readonly Result[]): Result
// ```
//
// | `results` | 返す値 |
// | --- | --- |
// | 成功が1件以上ある | 成功。`sumOk` の合計を成功の件数で割った値を入れる |
// | 空の配列、または失敗だけ | 失敗。エラー文は `"成功なし"` |
//
// - `value` が `0` の成功も1件として数えます。
//
// **例**
//
// ```ts
// averageOk([
//   { ok: true, value: 0 },
//   { ok: false, error: "x" },
//   { ok: true, value: 5 },
// ])
// → { ok: true, value: 2.5 }
// ```
//
// 復習 問10、問11、問12、03章Q03問13

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function sumOk() {}
