// 問7 { address?: { city } } の city を返す
//
// `address` は、ない場合があります。
//
// | `address` | 返す値 |
// | --- | --- |
// | ある | `address` の `city` |
// | ない | `"不明"` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 値がない場合は `?.` と `??` で扱う
//
// **例**
//
// ```ts
// cityOrUnknown({})
// → "不明"
// ```
//
// 復習 問4、問6、02章Q02問13

export function cityOrUnknown() {}
