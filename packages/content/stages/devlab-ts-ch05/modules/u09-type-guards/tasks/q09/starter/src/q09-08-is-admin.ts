// 問8 【型ガード】User | Admin を受け取り、Admin か（"role" in user で確かめる）。戻り値の型は user is Admin
//     例: isAdmin({ name: "山田", age: 30, role: "admin" }) → true
// ファイル内に定義済みの User 型と Admin 型を使ってください。
// 構造的型付けでは User に追加のプロパティがあることもあります。role の値が "admin" かも確認してください。
//
// 復習 問1、問7、03章Q06問15

export type User = { name: string; age: number };

export type Admin = User & { role: "admin" };

export function isAdmin() {}
