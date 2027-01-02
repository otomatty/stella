// 問8 email だけを変えた新しい User を返す
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
// User 型は定義済み。
//
// changeEmail
//   引数: user（User）
//   引数: email（string）
//   戻り値: User
//     user の email だけを引数の email に置き換えた利用者
//     空の文字列もそのまま使う
//   条件:
//     - スプレッド構文で新しいオブジェクトを作る
//     - 元のオブジェクトを変えない
//   例:
//     user: { id: 1, name: "山田", age: 30, email: "y@example.com" }
//     email: "new@example.com"
//     結果: { id: 1, name: "山田", age: 30, email: "new@example.com" }
//   例:
//     user: { id: 2, name: "花", age: 0, email: "x@y" }
//     email: ""
//     結果: { id: 2, name: "花", age: 0, email: "" }
//
// 復習 問5、問7、02章Q02問8

export type User = { id: number; name: string; age: number; email: string };

export function changeEmail() {}
