// 問10 patch { name, email } の値で上書きした新しい User を返す
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
// User 型は定義済み。
//
// mergeUser
//   引数: user（User）
//   引数: patch（{ name: string; email: string }）※ 上書きする値
//   戻り値: User
//     id、age → user の値
//     name、email → patch の値
//   条件:
//     - スプレッド構文で新しいオブジェクトを作る
//     - 元のオブジェクト（user と patch）を変えない
//   例:
//     user: { id: 1, name: "山田", age: 30, email: "y@example.com" }
//     patch: { name: "山田太郎", email: "t@example.com" }
//     結果: { id: 1, name: "山田太郎", age: 30, email: "t@example.com" }
//   （図は Web の問題ページにあります）
//
// 復習 問5、問8、02章Q02問8

export type User = { id: number; name: string; age: number; email: string };

export function mergeUser() {}
