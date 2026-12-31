// 問6 { address?: { city } } の city を返す
//
// `address` は、ない場合があります。
//
// | `address` | 返す値 |
// | --- | --- |
// | ある | `address` の `city` |
// | ない | `undefined` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - `address` がない場合は `?.` で扱う
//
// **例**
//
// ```ts
// cityOf({ address: { city: "渋谷区" } })
// → "渋谷区"
// ```
//
// 復習 問3、問5、02章Q02問13

export function cityOf() {}
