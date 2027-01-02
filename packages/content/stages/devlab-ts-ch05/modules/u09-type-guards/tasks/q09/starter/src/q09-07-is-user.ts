// 問7 名前と年齢を持つ利用者の形かどうかを調べる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// User 型は定義済み。
//
// isUser
//   引数: value（unknown）
//   戻り値: value is User
//     null でないオブジェクトで、name が文字列、age が数値 → true
//     それ以外 → false
//   例: isUser({ name: "", age: 0 }) → true
//   例: isUser({ name: "山田" }) → false
//
// 復習 問1、問2、04章Q06問12

export type User = { name: string; age: number };

export function isUser() {}
