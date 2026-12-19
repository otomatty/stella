// 問10 Omit<User, "id"> と id から User を作る
//     例: createUser(input, 7).id → 7
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// register(input: Omit<User, "id">, id: number): Pick<User, "id" | "name">
// createUser を呼び、外向けに id と name だけを取り出して返します。
// 例　register(Object.freeze({name:"空",age:0,password:"p",email:"a"}),2) → {id:2,name:"空"}
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// createUser（Omit）。関数は function で宣言します。
//
// 復習　問4、問7、07章Q03問6

export type User = { id: number; name: string; email: string; password: string; age: number };

export function createUser() {}
