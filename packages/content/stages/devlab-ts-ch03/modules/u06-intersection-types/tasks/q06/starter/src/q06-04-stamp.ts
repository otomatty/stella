// 問4 Named に createdAt を足した Named & Timestamped を返す
//
// **条件**
//
// - `stamp` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 戻り値の型は `Named & Timestamped` と書く
//
// **例**
//
// ```ts
// stamp({ name: "メモ" }, new Date("2026-12-01T09:00:00Z"))
// → { name: "メモ", createdAt: new Date("2026-12-01T09:00:00Z") }
// ```
//
// 復習 問2、問3、02章Q03問11

export type Named = { name: string };

export type Timestamped = { createdAt: Date };

export function stamp() {}
