// 問15 型 Member を Named & Aged & { role: "admin" | "member" } として定義して export し、isAdultAdmin を書く
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Member`
//
// **条件**
//
// - `type` を使い、`Named & Aged & { role: "admin" | "member" }` に `Member` という名前を付ける
//
// ## 2. `isAdultAdmin`
//
// 管理者で、18歳以上かどうかを返します。
//
// ```ts
// isAdultAdmin(member: Member): boolean
// ```
//
// | `role` と年齢 | 返す値 |
// | --- | --- |
// | `"admin"` かつ18歳以上 | `true` |
// | それ以外 | `false` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// isAdultAdmin({ name: "山田", age: 30, role: "admin" })
// → true
// ```
//
// ## 3. `adminNames`
//
// `isAdultAdmin` が `true` になる人の名前を、入力順に返します。
//
// ```ts
// adminNames(rows: readonly (Member | null)[]): string[]
// ```
//
// - 人の情報がない行（`null`）は除きます。
//
// **例**
//
// ```ts
// adminNames([
//   null,
//   { name: "A", age: 18, role: "admin" },
//   { name: "B", age: 27, role: "member" },
//   { name: "C", age: 17, role: "admin" },
// ])
// → ["A"]
// ```
//
// 復習 問1、問11、問13、03章Q02問17、03章Q03問11

export type Named = { name: string };

export type Aged = { age: number };

// ここに型 Member と関数 isAdultAdmin を書く
