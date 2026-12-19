// 問5 型 UserOrProductKey を、User と Product のどちらかのプロパティ名として作る（keyof User | keyof Product）
//
// 入力: 定義済みの型 User と Product
// 出力: export する型 UserOrProductKey。
// User か Product のどちらかのプロパティ名のユニオン型（"id" | "name" | "email" | "age" | "code" |
// "price" | "stock"）と同じになる
// 例:
//   const k: UserOrProductKey = "email"  // 代入できる
//   const k: UserOrProductKey = "stock"  // 代入できる
//   const k: UserOrProductKey = "title"  // 代入できない
// 条件:
//   - プロパティ名を手で書き並べず、User と Product の型から作る
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// UserOrProductKey（keyof）。
//
// 復習　問1、問2、03章Q02問2、07章Q01問8

export type User = { id: number; name: string; email: string; age: number };

export type Product = { code: string; price: number; stock: number };

// ここに型 UserOrProductKey を書く
