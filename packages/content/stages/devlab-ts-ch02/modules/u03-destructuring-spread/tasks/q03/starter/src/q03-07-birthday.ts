// 問7 age を1増やした新しい User を返す
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
// User 型は定義済み。
//
// birthday
//   引数: user（User）
//   戻り値: User
//     user の age を1増やし、ほかの値はそのまま
//   条件:
//     - スプレッド構文で新しいオブジェクトを作る
//     - 元のオブジェクトを変えない
//   例:
//     user: { id: 1, name: "山田", age: 30, email: "y@example.com" }
//     結果: { id: 1, name: "山田", age: 31, email: "y@example.com" }
//   例:
//     user: { id: 2, name: "花", age: 0, email: "x@y" }
//     結果: { id: 2, name: "花", age: 1, email: "x@y" }
//
// 復習 問3、問4、02章Q02問15

export type User = { id: number; name: string; age: number; email: string };

export function birthday() {}
