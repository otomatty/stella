// 問13 user の、keys に並べたプロパティの値を、その順に並べた配列を返す。keys は readonly (keyof User)[]
//     例: valuesOf(user, ["name", "age"]) → ["山田", 30]
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// valuesOf（keyof）。関数は function で宣言します。
//
// 復習　問7、問9、問11、05章Q07問2、07章Q01問13

export type User = { id: number; name: string; email: string; age: number };

export function valuesOf() {}
