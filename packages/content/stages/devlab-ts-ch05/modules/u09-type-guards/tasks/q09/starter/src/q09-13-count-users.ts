// 問13 名前と年齢を持つ利用者の数を調べる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// User 型は定義済み。
//
// countUsers
//   引数: values（readonly unknown[]）
//   戻り値: number
//     null でないオブジェクトで、name が文字列、age が数値の要素の数
//   条件: 戻り値の型が value is User の型ガード関数を自分で書いて使う
//   例: countUsers([{ name: "山田", age: 30 }, "x"]) → 1
//   例: countUsers([{ name: "", age: 0 }, { name: "山田" }, null]) → 1
//
// 復習 問7、問11、問12、05章Q07問4

export type User = { name: string; age: number };

export function countUsers() {}
