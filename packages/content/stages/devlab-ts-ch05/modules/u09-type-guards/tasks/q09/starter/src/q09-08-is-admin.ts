// 問8 利用者が管理者かどうかを調べる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// User 型と Admin 型は定義済み。
//
// isAdmin
//   引数: user（User | Admin）
//   戻り値: user is Admin
//     role があり、値が "admin" → true
//     それ以外 → false
//   条件: "role" in user で項目の有無を確かめる
//   補足: User 型の値にも、型の定義にない項目が付いている場合がある
//   例: isAdmin({ name: "山田", age: 30, role: "admin" }) → true
//   例: isAdmin({ name: "佐藤", age: 25 }) → false
//
// 復習 問1、問7、03章Q06問15

export type User = { name: string; age: number };

export type Admin = User & { role: "admin" };

export function isAdmin() {}
