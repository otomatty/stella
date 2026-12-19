// 問題
// keyof 型 と書くと、その型のプロパティ名のユニオン型になります。型 User は定義済みです。
//
// 1. 型 UserKey を keyof で作って export する（"id" | "name" | "email" | "age" になる）
//
// 2. getField(user, key) を書く。key は UserKey。user のそのプロパティの値を返す。戻り値は string | number
//
// 3. fieldsText(user, keys) を書く。keys は readonly UserKey[]。"name=山田, age=30" の形にする
//
// 4. sortUsers(users, key) を書く。key のプロパティの値で、小さい順（文字列は辞書順）に並べた新しい配列を返す。
//    引数の配列は readonly User[]。同じ値なら元の順
//
// 5. isUserKey(text) を書く。UserKey のどれかなら true。戻り値の型は text is UserKey
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// userTable(users: readonly User[], sort: string, columns: readonly string[]): string[]
// isUserKey で並べ替えキーと表示項目を確かめます。並べ替えキーが不正なら Error、無効な表示項目は除き、
// 重複した項目は最初だけ残します。sortUsers で並べて fieldsText で各行を作ります。
// 例　userTable(Object.freeze([{id:5,name:"水",age:3,email:"b"},{id:7,name:"空",age:0,email:"a"},{id:6,
//   name:"海",age:3,email:"b"}]),"age",["id","unknown","age","id"]) → ["id=7, age=0","id=5, age=3",
//   "id=6, age=3"]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// UserKey（keyof）。関数は function で宣言します。
//
// 復習　問12、問15、問18、05章Q07問15、07章Q01問17

export type User = { id: number; name: string; email: string; age: number };

export type UserKey = unknown;

export function getField() {}

export function fieldsText() {}

export function sortUsers() {}

export function isUserKey() {}
