// 問6 分割代入で name と age を取り出し、「山田（30）」の形にする
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
// User 型は定義済み。
//
// userSummary
//   引数: user（User）
//   戻り値: string
//     名前と、年齢を全角の括弧で囲んだ "山田（30）" の形
//   条件: 分割代入で name と age を取り出す
//   例: userSummary({ id: 1, name: "山田", age: 30, email: "y@example.com" }) → "山田（30）"
//   例: userSummary({ id: 7, name: "花", age: 0, email: "a@b" }) → "花（0）"
//
// 復習 問1、02章Q01問12

export type User = { id: number; name: string; age: number; email: string };

export function userSummary() {}
