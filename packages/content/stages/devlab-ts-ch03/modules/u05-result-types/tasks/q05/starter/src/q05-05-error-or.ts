// 問5 失敗なら error、成功なら fallback を返す
//
// 2つ目の引数 `fallback` に、成功した場合に使う文字列を受け取ります。
//
// | 1つ目の引数 | 返す値 |
// | --- | --- |
// | 失敗 | `error` の文字列 |
// | 成功 | `fallback` |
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
// errorOr({ ok: false, error: "x" }, "なし")
// → "x"
// ```
//
// 復習 問3、問4、03章Q03問14

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function errorOr() {}
