// 問17 undefined なら null に変える
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `undefinedToNull`
//
// 文字列か `undefined` を受け取ります。`undefined` なら `null`、文字列ならそのまま返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 値がない場合は `??` で扱う
//
// **例**
//
// ```ts
// undefinedToNull(undefined)
// → null
// ```
//
// ## 2. `phoneValues`
//
// 連絡先の一覧から、電話番号の配列を作って返します。
//
// ```ts
// phoneValues(list: readonly { phone?: string | null }[]): (string | null)[]
// ```
//
// | `phone` | 配列に入れる値 |
// | --- | --- |
// | 文字列 | 前後の空白を除いた文字列。空の文字列になっても残す |
// | 未設定か `null` | `undefinedToNull` でそろえた `null` |
//
// - 配列の位置は変えません。
//
// **例**
//
// ```ts
// phoneValues([{}, { phone: null }, { phone: " 03 " }, { phone: " " }])
// → [null, null, "03", ""]
// ```
//
// 復習 問12、問14、問16、02章Q02問3、02章Q04問5

export function undefinedToNull() {}
