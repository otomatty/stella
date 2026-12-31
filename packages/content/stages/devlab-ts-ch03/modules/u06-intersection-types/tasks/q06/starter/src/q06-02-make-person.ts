// 問2 name と age から Named & Aged を作る
//
// `name` と `age` を1つのオブジェクトにまとめて返します。
//
// （図は Web の問題ページにあります）
//
// **条件**
//
// - `makePerson` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 戻り値の型は `Named & Aged` と書く
//
// **例**
//
// ```ts
// makePerson("山田", 30)
// → { name: "山田", age: 30 }
// ```
//
// 復習 問1、02章Q01問5

export type Named = { name: string };

export type Aged = { age: number };

export function makePerson() {}
