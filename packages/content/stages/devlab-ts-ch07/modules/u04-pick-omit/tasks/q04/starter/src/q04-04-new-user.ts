// 問4 型 NewUser を、User から id を除いて作る
//
// 入力: 定義済みの型 User
// 出力: export する型 NewUser。User から id を除いた型（{ name: string; email: string; password: string;
// age: number }）と同じになる
// 例:
//   const u: NewUser = { name: "taro", email: "t@example.com", password: "x", age: 20 }  // 代入できる
//   const u: NewUser = { id: 1, name: "taro", email: "t@example.com", password: "x",
// age: 20 }  // 代入できない（id は除く）
// 条件:
//   - プロパティを手で書き並べず、Omit を使って作る
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// NewUser（Omit）。
//
// 復習 問2、問3、07章Q02問1

export type User = { id: number; name: string; email: string; password: string; age: number };

// ここに型 NewUser を書く
