// 問10 文字列を Number で数値にする
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `parseOrNull`
//
// 文字列を `Number` で数値にして返します。`NaN` になるなら `null` を返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// parseOrNull("abc")
// → null
// ```
//
// ## 2. `parseField`
//
// 入力欄の文字列を数値にして返します。
//
// ```ts
// parseField(text: string | undefined): number | null | undefined
// ```
//
// | `text` | 返す値 |
// | --- | --- |
// | 未入力（`undefined`） | `undefined` |
// | 空白だけ | `null` |
// | 有限の数に変換できない | `null` |
// | それ以外 | `parseOrNull` で変換した数値 |
//
// **例**
//
// ```ts
// parseField(" 0 ")
// → 0
// ```
//
// 復習 問3、問8、01章Q04問12、03章Q01問6

export function parseOrNull() {}
