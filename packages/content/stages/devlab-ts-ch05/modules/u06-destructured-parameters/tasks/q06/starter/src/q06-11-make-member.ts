// 問11 名前と役割からメンバーを作る
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
//
// makeMember
//   引数: { name, role }（{ name: string; role?: "admin" | "member" }）※ role は省略すると "member"
//   戻り値: { name: string; role: "admin" | "member" }
//     name → 引数の name
//     role → 分割代入で得た役割
//   条件: 引数の位置で分割代入し、省略時の値もそこに書く
//   例: makeMember({ name: "山田" }) → { name: "山田", role: "member" }
//
// 復習 問1、問5、問10、05章Q04問12

export function makeMember() {}
