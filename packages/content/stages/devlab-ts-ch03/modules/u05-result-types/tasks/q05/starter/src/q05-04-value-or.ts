// 問4 成功なら value、失敗なら fallback を返す
//
// 2つ目の引数 `fallback` に、失敗した場合に使う数値を受け取ります。
//
// | 1つ目の引数 | 返す値 |
// | --- | --- |
// | 成功 | `value` の数値 |
// | 失敗 | `fallback` |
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
// valueOr({ ok: false, error: "x" }, 0)
// → 0
// ```
//
// 復習 問2、問3、03章Q03問3

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function valueOr() {}
