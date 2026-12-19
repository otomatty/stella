// 問13 引数の位置で分割代入して（function greetByName({ name }: User)）、「こんにちは、山田さん」を返す
//     例: greetByName(山田) → "こんにちは、山田さん"
// 引数と戻り値には型注釈を付けます。
// 定義済みの User 型を使います。
//
// 追加する関数も同じファイルから export します。
// greetAs(user: User, options: { alias?: string }): string
// alias の前後の空白を取り、空か省略の場合は元の名前を使います。元の利用者を変えずに新しい利用者を作り、
// greetByName であいさつします。
// 例　greetAs(Object.freeze({id:1,name:"空",age:20,email:"a"}),{alias:" 海 "}) → "こんにちは、海さん"
// greetByName は function で宣言し、分割代入を使います。
//
// 復習　問6、問8、問10、01章Q05問9、02章Q02問19

export type User = { id: number; name: string; age: number; email: string };

export function greetByName() {}
