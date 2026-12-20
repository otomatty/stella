// 問14 2人の User で値が違うプロパティ名を、id、name、email、age の順で返す
//     例: differentKeys(a, b) → ["age"]
// 引数と戻り値に型注釈を付けます。
// 戻り値の型に keyof User を使います。
//
// 追加する関数も同じファイルから export します。
// changes(before: User, after: User): string[]
// differentKeys で見つけた相違点だけを、同じ順に「項目名: 前 → 後」の形にします。
// 例 changes({id:5,name:"水",age:3,email:"b"},{id:6,name:"海",age:3,email:"b"}) → ["id: 5 → 6",
//   "name: 水 → 海"]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// differentKeys（keyof）。関数は function で宣言します。
//
// 復習 問7、問12、問13、05章Q07問4、07章Q01問16

export type User = { id: number; name: string; email: string; age: number };

export function differentKeys() {}
