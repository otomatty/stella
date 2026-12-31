// 問13 いちばん年上の人の name を返す
//
// | 受け取る配列 | 結果 |
// | --- | --- |
// | いちばん年上の人が1人 | その人の `name` を返す |
// | いちばん年上の人が複数 | その中で配列の先に出てくる人の `name` を返す |
// | 空の配列 | `Error` を投げる |
//
// **条件**
//
// - `oldestName` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 引数の型は `readonly (Named & Aged)[]` と書く
//
// **例**
//
// ```ts
// oldestName([
//   { name: "山田", age: 30 },
//   { name: "佐藤", age: 45 },
// ])
// → "佐藤"
// ```
//
// 復習 問1、問11、問12、02章Q07問18

export type Named = { name: string };

export type Aged = { age: number };

export function oldestName() {}
