// 問2 型 UserContact を、User から name と email を取り出して作る
//
// 入力: 定義済みの型 User
// 出力: export する型 UserContact。User から name と email だけを取り出した型（{ name: string; email: string }）と同じになる
// 例:
//   const u: UserContact = { name: "taro", email: "t@example.com" }  // 代入できる
//   const u: UserContact = { name: "taro" }  // 代入できない（email が足りない）
// 条件:
//   - プロパティを手で書き並べず、Pick を使って作る

export type User = { id: number; name: string; email: string; password: string; age: number };

// ここに型 UserContact を書く
