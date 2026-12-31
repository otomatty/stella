// 問14 { phone?: string | null } の phone を返す
//
// | `phone` | 返す値 |
// | --- | --- |
// | 文字列 | その文字列 |
// | `undefined` | `"なし"` |
// | `null` | `"なし"` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 値がない場合は `??` で扱う
//
// **例**
//
// ```ts
// phoneText({ phone: null })
// → "なし"
// ```
//
// 復習 問6、問7、問11、02章Q02問3

export function phoneText() {}
