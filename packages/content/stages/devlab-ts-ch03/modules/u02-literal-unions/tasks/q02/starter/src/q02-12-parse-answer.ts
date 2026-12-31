// 問12 型 Answerを定義して export し、parseAnswer を書く
//
// 型を1つ、関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Answer`
//
// 回答を表す型です。値は `"yes"`、`"no"`、`"maybe"` のいずれかです。
//
// **条件**
//
// - `type` と `|` を使い、リテラル型のユニオンを定義する
//
// ## 2. `parseAnswer`
//
// 文字列を小文字にして、回答として読み取ります。
//
// ```ts
// parseAnswer(text: string): Answer | undefined
// ```
//
// | 小文字にした文字列 | 返す値 |
// | --- | --- |
// | `Answer` に含まれる | その回答 |
// | それ以外 | `undefined` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// parseAnswer("YES")
// → "yes"
// ```
//
// ## 3. `responseCounts`
//
// `"yes"` と、読み取れなかった回答の数を別々に返します。
//
// ```ts
// responseCounts(texts: readonly string[]): { yes: number; invalid: number }
// ```
//
// | 読み取った結果 | 数えるところ |
// | --- | --- |
// | `"yes"` | `yes` |
// | 読み取れない | `invalid` |
// | `"no"` または `"maybe"` | どちらにも数えない |
//
// 1. 各文字列の前後の空白を取り除きます。
// 2. `parseAnswer` で読み取ってから数えます。
//
// **例**
//
// ```ts
// responseCounts([" Yes ", "NO", "maybe", "?", ""])
// → { yes: 1, invalid: 2 }
// ```
//
// 復習 問2、問6、問10、02章Q04問7、03章Q01問12

// ここに型 Answer と関数 parseAnswer を書く
