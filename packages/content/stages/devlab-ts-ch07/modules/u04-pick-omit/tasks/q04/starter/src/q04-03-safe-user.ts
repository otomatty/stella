// 問3 型 SafeUser を、User から password を除いて作る
//
// 入力: 定義済みの型 User
// 出力: export する型 SafeUser。User から password を除いた型（{ id: number; name: string;
// email: string; age: number }）と同じになる
// 例:
//   const u: SafeUser = { id: 1, name: "taro", email: "t@example.com", age: 20 }  // 代入できる
//   const u: SafeUser = { id: 1, name: "taro", email: "t@example.com", age: 20,
// password: "x" }  // 代入できない（password は除く）
// 条件:
//   - プロパティを手で書き並べず、Omit を使って作る
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// SafeUser（Omit）。
//
// 復習 問1、問2、07章Q02問1

export type User = { id: number; name: string; email: string; password: string; age: number };

// ここに型 SafeUser を書く
