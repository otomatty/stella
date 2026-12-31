// 問8 「#3 山田」を返す
//
// `#` を付けた `id` と名前を、半角スペースでつないで返します。
//
// **条件**
//
// - `idLabel` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 引数の型は `Named & Identified` と書く
//
// **例**
//
// ```ts
// idLabel({ id: 3, name: "山田" })
// → "#3 山田"
// ```
//
// 復習 問1、問5、02章Q01問7

export type Named = { name: string };

export type Identified = { id: number };

export function idLabel() {}
