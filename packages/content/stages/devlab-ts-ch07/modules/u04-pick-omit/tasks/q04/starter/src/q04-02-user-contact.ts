// 問2 型 UserContact を、User から name と email を取り出して作る
//
// 入力: 定義済みの型 User
// 出力: export する型 UserContact。User から name と email だけを取り出した型（{ name: string;
// email: string }）と同じになる
// 例:
//   const u: UserContact = { name: "taro", email: "t@example.com" }  // 代入できる
//   const u: UserContact = { name: "taro" }  // 代入できない（email が足りない）
// 条件:
//   - プロパティを手で書き並べず、Pick を使って作る
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// UserContact（Pick）。
//
// 復習　問1、07章Q02問1

export type User = { id: number; name: string; email: string; password: string; age: number };

// ここに型 UserContact を書く
