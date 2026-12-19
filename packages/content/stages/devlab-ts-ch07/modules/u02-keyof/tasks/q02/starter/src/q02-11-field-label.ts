// 問11 User のプロパティ名を日本語にする。id は "ID"、name は "名前"、email は "メール"、
// age は "年齢"（switch ですべての場合を書く）
//     例: fieldLabel("email") → "メール"
// 引数と戻り値に型注釈を付けます。
// 引数の型に keyof User を使います。
//
// 追加する関数も同じファイルから export します。
// profileLines(user: User, keys: readonly (keyof User)[]): string[]
// 指定された項目を fieldLabel で日本語にし、項目名と値を全角の「：」でつないで配列にします。
// 項目は指定順で、同じキーが2度あれば両方を残します。
// 例　profileLines({id:1,name:"和",age:20,email:"a@example.com"},["age","name"]) → ["年齢：20","名前：和"]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// fieldLabel（keyof）。関数は function で宣言します。
//
// 復習　問1、問6、問10、04章Q02問2、07章Q01問19

export type User = { id: number; name: string; email: string; age: number };

export function fieldLabel() {}
