// 問2 型 RequiredProfile を Profile から作る（すべて省略できない）
//
// 入力: 定義済みの型 Profile
// 出力: export する型 RequiredProfile。Profile のすべてのプロパティを省略できなくした型（{ name: string;
// email: string; age: number }）と同じになる
// 例:
//   const p: RequiredProfile = { name: "a", email: "a@example.com", age: 20 }  // 代入できる
//   const p: RequiredProfile = { name: "a" }  // 代入できない（email と age が足りない）
// 条件:
//   - プロパティを手で書き並べず、Required を使って作る
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// RequiredProfile（Required）。
//
// 復習　問1、07章Q01問1

export type Profile = { name: string; email?: string; age?: number };

// ここに型 RequiredProfile を書く
