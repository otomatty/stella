// 問11 null か undefined なら true
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `isMissing`
//
// `null` か `undefined` なら `true`、それ以外は `false` を返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - `=== null` と `=== undefined` で、どちらの場合も確かめる
//
// **例**
//
// ```ts
// isMissing(null)
// → true
// ```
//
// ## 2. `fieldStatus`
//
// 入力欄の状態を返します。
//
// ```ts
// fieldStatus(value: string | null | undefined): "未入力" | "空欄" | "記入済み"
// ```
//
// | `value` | 返す値 |
// | --- | --- |
// | `isMissing` が `true` | `"未入力"` |
// | 前後の空白を除くと空 | `"空欄"` |
// | それ以外 | `"記入済み"` |
//
// **例**
//
// ```ts
// fieldStatus(null)
// → "未入力"
// ```
//
// 復習 問4、問8、問10、03章Q01問7、03章Q02問17

export function isMissing() {}
