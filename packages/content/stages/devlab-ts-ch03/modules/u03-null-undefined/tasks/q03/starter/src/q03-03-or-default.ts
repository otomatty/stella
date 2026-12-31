// 問3 数値か undefined を受け取り、undefined なら fallback を返す
//
// 1つ目の引数に数値か `undefined`、2つ目の引数 `fallback` に代わりの数値を受け取ります。
//
// | 1つ目の引数 | 返す値 |
// | --- | --- |
// | 数値 | その数値 |
// | `undefined` | `fallback` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 値がない場合は `??` で扱う
//
// **例**
//
// ```ts
// orDefault(undefined, 10)
// → 10
// ```
//
// 復習 問1、問2、02章Q02問6

export function orDefault() {}
