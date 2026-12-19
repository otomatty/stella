// 問18 profile の足りないところを defaults（Required<Profile>）で補った Required<Profile> を返す
//     例: fillProfile({ name: "山田" }, { name: "", email: "-", age: 0 }) → { name: "山田", email: "-",
//   age: 0 }
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// profiles(rows: readonly Profile[], defaults: Required<Profile>,
//   key: "name" | "age"): Readonly<Required<Profile>>[]
// fillProfile で不足を補い、年齢なら昇順、名前なら localeCompare の順に並べます。
// 同値なら元の順で、各結果は凍結したコピーです。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// fillProfile（Required）。関数は function で宣言します。
//
// 復習　問7、問8、問12、07章Q01問14、07章Q02問15

export type Profile = { name: string; email?: string; age?: number };

export function fillProfile() {}
