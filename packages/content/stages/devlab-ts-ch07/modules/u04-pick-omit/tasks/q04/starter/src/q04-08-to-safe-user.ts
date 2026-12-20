// 問8 User から password を除いたオブジェクトを返す。戻り値は Omit<User, "password">
//     例: toSafeUser(user) → password のない User
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// toSafeUser（Omit）。関数は function で宣言します。
//
// 復習 問4、問7、07章Q01問14

export type User = { id: number; name: string; email: string; password: string; age: number };

export function toSafeUser() {}
