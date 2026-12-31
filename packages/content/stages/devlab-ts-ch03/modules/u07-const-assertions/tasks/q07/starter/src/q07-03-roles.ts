// 問3 定数 ROLES を ["admin", "editor", "viewer"] として宣言する
//
// 定数に加えて関数を1つ作り、同じファイルから `export` します。
//
// `canEdit` は、編集できるかを返します。
//
// ```ts
// canEdit(role: "admin" | "editor" | "viewer"): boolean
// ```
//
// | `role` | 返す値 |
// | --- | --- |
// | `ROLES` の先頭か2番目 | `true` |
// | それ以外 | `false` |
//
// **条件**
//
// - 定数の宣言に `as const` を付ける
//
// **例**
//
// ```ts
// canEdit("admin")
// → true
// ```
//
// 復習 問1、03章Q02問17

// ここに ROLES を宣言する
