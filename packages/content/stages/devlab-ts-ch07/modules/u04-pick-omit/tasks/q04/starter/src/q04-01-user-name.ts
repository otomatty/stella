// 問1 型 UserName を、User から name だけを取り出して作る
//
// 入力: 定義済みの型 User
// 出力: export する型 UserName。User から name だけを取り出した型（{ name: string }）と同じになる
// 例:
//   const u: UserName = { name: "taro" }  // 代入できる
//   const u: UserName = { name: "taro", id: 1 }  // 代入できない（余分なプロパティ）
// 条件:
//   - プロパティを手で書き並べず、Pick を使って作る
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// UserName（Pick）。

export type User = { id: number; name: string; email: string; password: string; age: number };

// ここに型 UserName を書く
