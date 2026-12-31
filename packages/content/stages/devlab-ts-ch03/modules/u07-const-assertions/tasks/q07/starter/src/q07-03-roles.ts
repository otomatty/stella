// 問3 役割を定数にまとめ、編集できるか調べる
// 定数を1つ、関数を1つ書く。どちらも export する。
//
// 1. 定数 ROLES
//   値: ["admin", "editor", "viewer"]
//   型: readonly ["admin", "editor", "viewer"]
//   条件: 宣言に as const を付ける
//
// 2. canEdit
//   引数: role（"admin" | "editor" | "viewer"）
//   戻り値: boolean
//     ROLES の先頭か2番目と一致する → true
//     それ以外 → false
//   例: canEdit("editor") → true
//   例: canEdit("viewer") → false
//
// 復習 問1、03章Q02問17

// ここから下に書く
