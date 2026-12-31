// 問12 最初に見つかった失敗の error を返す
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `firstError`
//
// 結果の配列を先頭から見て、最初の失敗のエラー文を返します。
//
// | 結果の配列 | 返す値 |
// | --- | --- |
// | 失敗がある | 最初の失敗の `error` |
// | 失敗がない | `undefined` |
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
// firstError([{ ok: true, value: 1 }, { ok: false, error: "x" }])
// → "x"
// ```
//
// ## 2. `firstIssue`
//
// 最初の失敗について、表示用の文字列を返します。
//
// ```ts
// firstIssue(results: readonly Result[]): string
// ```
//
// | `firstError` が返した値 | 返す値 |
// | --- | --- |
// | `undefined` | `"問題なし"` |
// | 空の文字列 `""` | `"原因不明"` |
// | それ以外 | `"要確認 "` の後にエラー文を付けた文字列 |
//
// - `"要確認"` とエラー文は半角スペース1つでつなぎます。
//
// **例**
//
// ```ts
// firstIssue([{ ok: true, value: 2 }, { ok: false, error: "数値" }])
// → "要確認 数値"
// ```
//
// 復習 問5、問10、問11、03章Q03問9

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function firstError() {}
