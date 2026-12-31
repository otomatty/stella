// 問18 型 Tokenを定義して export し、tokenText を書く
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Token`
//
// 式を作る1つ分の数値や演算子を表す型を定義します。
//
// | 式の部品 | `type` | ほかのプロパティ |
// | --- | --- | --- |
// | 数値 | `"number"` | 数値 `value: number` |
// | 足す記号 | `"plus"` | なし |
// | 引く記号 | `"minus"` | なし |
//
// **条件**
//
// - `type` と `|` を使い、判別可能なユニオン型を定義する
//
// ## 2. `tokenText`
//
// 式の部品1つを文字列にして返します。
//
// ```ts
// tokenText(token: Token): string
// ```
//
// | `type` | 返す値 |
// | --- | --- |
// | `"number"` | `value` を文字列にしたもの |
// | `"plus"` | `"+"` |
// | `"minus"` | `"-"` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// tokenText({ type: "plus" })
// → "+"
// ```
//
// ## 3. `expression`
//
// 正しく並んだ数値と演算子を、1つの文字列にして返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// expression(tokens: readonly Token[]): string | null
// ```
//
// | 並び方 | 返す値 |
// | --- | --- |
// | 数値で始まり、数値と演算子が交互に並び、数値で終わる | 各部品を `tokenText` で表示し、半角スペース1つずつでつないだ文字列 |
// | 数値が1個だけ | その数値を `tokenText` で表示した文字列 |
// | 空の配列 | `null` |
// | 数値が連続する | `null` |
// | 演算子が先頭か末尾にある | `null` |
// | 演算子が連続する | `null` |
//
// **例**
//
// ```ts
// expression([
//   { type: "number", value: 0 },
//   { type: "minus" },
//   { type: "number", value: 2 },
// ])
// → "0 - 2"
// ```
//
// ```ts
// expression([{ type: "number", value: 0 }, { type: "number", value: 2 }])
// → null
// ```
//
// ```ts
// expression([{ type: "number", value: 0 }, { type: "minus" }])
// → null
// ```
//
// 復習 問6、問9、問11、03章Q01問3、03章Q03問18

// ここに型 Token と関数 tokenText を書く
