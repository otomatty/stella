// 問7 user の key のプロパティを返す。key の型は keyof User、戻り値は string | number
//     例: userField(user, "name") → "山田"
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// userField（keyof）。関数は function で宣言します。
//
// 復習 問1、問6、07章Q01問19

export type User = { id: number; name: string; email: string; age: number };

export function userField() {}
