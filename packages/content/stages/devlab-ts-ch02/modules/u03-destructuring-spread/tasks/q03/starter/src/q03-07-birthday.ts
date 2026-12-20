// 問7 age を1増やした新しい User を返す
//     例: birthday(30歳の山田) → age が 31 の新しい User
// 引数と戻り値には型注釈を付けます。
// 定義済みの User 型を使います。
// 元のオブジェクトを変えず、スプレッド構文で新しいオブジェクトを作ります。
// birthday は function で宣言し、スプレッド構文を使います。
//
// 復習 問3、問4、02章Q02問15

export type User = { id: number; name: string; age: number; email: string };

export function birthday() {}
