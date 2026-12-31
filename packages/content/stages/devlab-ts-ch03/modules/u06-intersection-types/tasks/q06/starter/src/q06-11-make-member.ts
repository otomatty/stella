// 問11 name、age、id から Named & Aged & Identified を作る
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `makeMember`
//
// 名前と年齢と ID を1つのオブジェクトにまとめて返します。
//
// **条件**
//
// - `makeMember` は `function` で宣言する
// - 引数と戻り値に型注釈を付ける
// - 戻り値の型は `Named & Aged & Identified` と書く
//
// **例**
//
// ```ts
// makeMember("山田", 30, 1)
// → { name: "山田", age: 30, id: 1 }
// ```
//
// ## 2. `memberFrom`
//
// 名前と年齢が登録できる条件を満たす人について、登録用のデータを返します。
//
// ```ts
// memberFrom(x: Named & Aged, id: number): (Named & Aged & Identified) | undefined
// ```
//
// | 名前と年齢 | 返す値 |
// | --- | --- |
// | 名前の前後の空白を除くと空になる、または18歳未満 | `undefined` |
// | それ以外 | 前後の空白を除いた名前、年齢、`id` をまとめたオブジェクト |
//
// **条件**
//
// - 登録用のデータは `makeMember` で作る
//
// **例**
//
// ```ts
// memberFrom({ name: " 雪 ", age: 18 }, 8)
// → { name: "雪", age: 18, id: 8 }
// ```
//
// 復習 問2、問3、問8、02章Q01問6、03章Q03問5

export type Named = { name: string };

export type Aged = { age: number };

export type Identified = { id: number };

export function makeMember() {}
