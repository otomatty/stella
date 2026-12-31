// 問題
//
// 型を1つと関数を4つ作り、すべて同じファイルから export します。
//
// ## 1. `ParseResult`
//
// | 結果 | プロパティ |
// | --- | --- |
// | 成功 | `ok: true` と、数値の `value` |
// | 失敗 | `ok: false` と、文字列の `error` |
//
// **条件**
//
// - 成功と失敗の2つを合わせたユニオン型にする
//
// ## 2. `parseNumber`
//
// 文字列の前後の空白を取り除き、数値への変換結果を返します。
//
// | 前後の空白を取り除いた文字列 | 返す値 |
// | --- | --- |
// | 空の文字列でなく、有限の数値に変換できる | 成功。変換した数値を入れる |
// | 空の文字列、または有限の数値に変換できない | 失敗。エラー文は `"数値ではありません: <text>"` の形 |
//
// - `<text>` には空白を取り除く前の文字列を入れます。
// - コロンの直後に半角スペースを1つ入れます。
// - ヒントは `Number(…)` と `Number.isFinite` です。
//
// **条件**
//
// - 例外を使わず、成功と失敗を値で返す
//
// **例**
//
// ```ts
// parseNumber(" 42 ")
// → { ok: true, value: 42 }
// ```
//
// ```ts
// parseNumber("abc")
// → { ok: false, error: "数値ではありません: abc" }
// ```
//
// ## 3. `unwrapOr`
//
// 結果に応じて、成功した値か代わりの値を返します。
//
// | 1つ目の引数 `result` | 返す値 |
// | --- | --- |
// | 成功 | `value` |
// | 失敗 | 2つ目の引数 `fallback` |
//
// ## 4. `sumValid`
//
// 成功の `value` だけを足した数値を返します。
//
// ```ts
// sumValid(results: readonly ParseResult[]): number
// ```
//
// ## 5. `importNumbers`
//
// 複数行を数値として読み取り、合計の成功か読み取りの失敗を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// importNumbers(lines: readonly string[], mode: "strict" | "skip"): ParseResult
// ```
//
// | `mode` | 失敗を返す場合 | 成功を返す場合 |
// | --- | --- | --- |
// | `"strict"` | 失敗があれば、入力順で最初の失敗をそのまま返す | すべて読み取れれば合計を返す。空の配列では合計は `0` |
// | `"skip"` | 成功が1つもなければ `"数値なし"` の失敗を返す | 読み取れない行を飛ばし、読み取れた値の合計を返す |
//
// - 各行は `parseNumber` で読み取ります。
// - 合計には `sumValid` を使います。
//
// **例**
//
// ```ts
// importNumbers([" 2 ", "?", "3", "x"], "skip")
// → { ok: true, value: 5 }
// ```
//
// 復習 問8、問13、問20、03章Q01問15、03章Q03問8、03章Q04問16

export type ParseResult = unknown;

export function parseNumber() {}

export function unwrapOr() {}

export function sumValid() {}
