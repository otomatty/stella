// 問12 Readonly<Profile> を受け取り、email だけを変えた新しい Readonly<Profile> を返す（元は変えない）
//     例: updateEmail(profile, "new@example.com").email → "new@example.com"
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// addressList(people: readonly Readonly<Profile>[], fallback: string): Readonly<Profile>[]
// email の指定がなければ updateEmail で補い、指定済みの人はそのままコピーして返します。空文字も指定済みです。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// updateEmail（Readonly）。関数は function で宣言します。
//
// 復習 問3、問8、問9、07章Q01問14、07章Q02問13

export type Profile = { name: string; email?: string; age?: number };

export function updateEmail() {}
