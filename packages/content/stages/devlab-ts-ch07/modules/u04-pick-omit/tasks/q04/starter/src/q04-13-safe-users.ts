// 問13 User の配列から、password を除いた配列を返す
//     例: safeUsers(users) → password のない User の配列
// 引数と戻り値に型注釈を付けます。
// 戻り値の配列の要素の型に Omit<User, "password"> を使います。
//
// 追加する関数も同じファイルから export します。
// directory(users: readonly User[], minAge: number): Readonly<Omit<User, "password">>[]
// 指定年齢以上の人を選び、safeUsers で公開項目だけにし、各要素を凍結して入力順に返します。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// safeUsers（Omit）。関数は function で宣言します。
//
// 復習　問4、問8、問12、07章Q02問15、07章Q03問3

export type User = { id: number; name: string; email: string; password: string; age: number };

export function safeUsers() {}
