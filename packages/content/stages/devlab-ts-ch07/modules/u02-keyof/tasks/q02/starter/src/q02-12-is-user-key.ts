// 問12 文字列が User のプロパティ名なら true。戻り値の型は text is keyof User
//     例: isUserKey("email") → true
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// userKeys(texts: readonly string[]): (keyof User)[]
// isUserKey で正しいキーを選び、同じものは最初だけ残して返します。
// 例 userKeys(["age","role","name","age","id"]) → ["age","name","id"]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// isUserKey（keyof）。関数は function で宣言します。
//
// 復習 問1、問7、問11、05章Q09問4、07章Q01問17

export type User = { id: number; name: string; email: string; age: number };

export function isUserKey() {}
