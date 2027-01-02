// 問9 分割代入で id と name を取り出し、{ id, name } だけのオブジェクトを返す
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
// User 型は定義済み。
//
// pickIdName
//   引数: user（User）
//   戻り値: { id: number; name: string }
//     id → user の id
//     name → user の name
//   条件:
//     - 分割代入で id と name を取り出す
//     - 返すオブジェクトの項目は id と name だけ
//   例:
//     user: { id: 1, name: "山田", age: 30, email: "y@example.com" }
//     結果: { id: 1, name: "山田" }
//
// 復習 問1、問6、02章Q01問5

export type User = { id: number; name: string; age: number; email: string };

export function pickIdName() {}
