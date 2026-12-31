// 問10 両方成功なら value を足した成功
//
// 2つの結果を受け取り、合計の成功か、先に見つかった失敗を返します。
//
// （図は Web の問題ページにあります）
//
// | `a` | `b` | 返す値 |
// | --- | --- | --- |
// | 成功 | 成功 | 2つの `value` を足した成功 |
// | 失敗 | 成功 | `a` の失敗をそのまま返す |
// | 成功 | 失敗 | `b` の失敗をそのまま返す |
// | 失敗 | 失敗 | `a` の失敗をそのまま返す |
//
// 1. 先に `a` を確かめます。失敗なら、そこで返します。
// 2. `a` が成功なら、次に `b` を確かめます。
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
// addResults({ ok: true, value: 1 }, { ok: true, value: 2 })
// → { ok: true, value: 3 }
// ```
//
// ```ts
// addResults({ ok: false, error: "a" }, { ok: true, value: 2 })
// → { ok: false, error: "a" }
// ```
//
// ```ts
// addResults({ ok: false, error: "a" }, { ok: false, error: "b" })
// → { ok: false, error: "a" }
// ```
//
// 復習 問3、問9、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function addResults() {}
