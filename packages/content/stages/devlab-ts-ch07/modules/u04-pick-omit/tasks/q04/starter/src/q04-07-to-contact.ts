// 問7 User から { name, email } を取り出して返す。戻り値は Pick<User, "name" | "email">
//     例: toContact(user) → { name: "山田", email: "y@example.com" }
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// toContact（Pick）。関数は function で宣言します。
//
// 復習 問1、問2、07章Q02問7

export type User = { id: number; name: string; email: string; password: string; age: number };

export function toContact() {}
