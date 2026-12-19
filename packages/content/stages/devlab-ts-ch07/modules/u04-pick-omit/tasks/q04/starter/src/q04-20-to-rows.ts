// 問20 型 UserRow を Pick<User, "id" | "name" | "age"> として作る。
// toRows(users) で UserRow の配列を id の小さい順に返す
//     例: toRows(users) → [{ id: 1, name: "山田", age: 30 }, …]
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// 並べ替えに使える項目名の型 SortKey も export します。toRows の戻り値の要素型から
// name を除いてキーを取り出し、"id" | "age" にします。型の定義には typeof、ReturnType、
// 番号を使った要素型の取り出し、Omit、keyof を使ってください。updatedRows の key はこの型にします。
// updatedRows(users: readonly User[], edits: readonly (Pick<User, "id"> & Partial<Pick<User,
//   "name" | "age">>)[], key: SortKey): Readonly<UserRow>[]
// toRows で一覧を作り、ID が一致する変更を順に重ねていきます。
// 存在しない ID は無視し、指定された名前・年齢だけを変更します。指定キーの昇順、同値なら ID 昇順に並べ、
// 1行ずつ凍結します。元は変えません。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// UserRow（Pick）。関数は function で宣言します。
//
// 復習　問15、問17、問18、07章Q01問12、07章Q02問15、07章Q03問11

export type User = { id: number; name: string; email: string; password: string; age: number };

// ここに型 UserRow と関数 toRows を書く
