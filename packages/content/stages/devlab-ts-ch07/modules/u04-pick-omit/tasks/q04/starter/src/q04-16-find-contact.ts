// 問16 id の User を探し、Pick<User, "name" | "email"> を返す。いなければ undefined
//     例: findContact(users, 1) → { name: "山田", email: "y@example.com" }
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// contacts(users: readonly User[], ids: readonly number[], missing: (id: number) => void): Pick<User,
//   "name" | "email">[]
// ID の初出ごとに findContact を使います。ない ID は missing に1回だけ渡し、
// 見つかった連絡先だけを指定順に返します。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// findContact（Pick）。関数は function で宣言します。
//
// 復習 問7、問12、問13、07章Q01問11、07章Q02問13、07章Q03問13

export type User = { id: number; name: string; email: string; password: string; age: number };

export function findContact() {}
