// 問1 型 UserKey を keyof User で作る
//
// 入力: 定義済みの型 User
// 出力: export する型 UserKey。User のプロパティ名のユニオン型（"id" | "name" | "email" | "age"）と同じになる
// 例:
//   const k: UserKey = "email"  // 代入できる
//   const k: UserKey = "password"  // 代入できない
// 条件:
//   - プロパティ名を手で書き並べず、User の型から作る

export type User = { id: number; name: string; email: string; age: number };

// ここに型 UserKey を書く
