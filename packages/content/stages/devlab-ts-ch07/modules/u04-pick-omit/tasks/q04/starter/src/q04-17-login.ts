// 問17 型 Credentials を Pick<User, "email" | "password"> として作る。login(users, credentials) は、
// email と password が一致する User を、password を除いて返す。いなければ undefined
//     例: login(users, { email: "y@example.com", password: "x" }) → password のない山田
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// accountView(users: readonly User[], credentials: Credentials, change: Partial<Pick<User,
//   "name" | "age">>): Readonly<Omit<User, "password">> | undefined
// 教材用データを login で照合します。一致しなければ undefined。成功時は name と age の指定分だけ変更し、
// 凍結した公開用のコピーを返します。元は変えず、変更オブジェクトに他の項目があっても取り込みません。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// Credentials（Pick）、login（Omit）。関数は function で宣言します。
//
// 復習　問13、問14、問16、07章Q01問14、07章Q02問13、07章Q03問11

export type User = { id: number; name: string; email: string; password: string; age: number };

// ここに型 Credentials と関数 login を書く
