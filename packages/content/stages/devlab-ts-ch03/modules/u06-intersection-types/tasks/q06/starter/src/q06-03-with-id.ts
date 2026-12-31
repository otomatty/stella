// 問3 Named に id を足した Named & Identified を返す
//
// **条件**
//
// - `withId` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 戻り値の型は `Named & Identified` と書く
//
// **例**
//
// ```ts
// withId({ name: "山田" }, 3)
// → { name: "山田", id: 3 }
// ```
//
// 復習 問1、問2、02章Q03問2

export type Named = { name: string };

export type Identified = { id: number };

export function withId() {}
