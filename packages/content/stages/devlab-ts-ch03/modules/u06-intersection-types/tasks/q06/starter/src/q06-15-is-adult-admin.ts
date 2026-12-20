// 問15 型 Member を Named & Aged & { role: "admin" | "member" } として定義して export し、
// isAdultAdmin(member: Member) を書く。role が admin で18歳以上なら true
//     例: isAdultAdmin({ name: "山田", age: 30, role: "admin" }) → true
// 引数と戻り値に型注釈を付ける。
// type を使って、& でつないだ型に名前を付ける。
//
// 追加する関数も同じファイルから export します。
// adminNames(rows: readonly (Member | null)[]): string[]
// 欠損している行を除き、isAdultAdmin を満たす人だけの名前を入力順に返します。
// 例 adminNames([null,{name:"A",age:18,role:"admin"},{name:"B",age:27,role:"member"},{name:"C",age:17,
//   role:"admin"}]) → ["A"]
//
// 復習 問1、問11、問13、03章Q02問17、03章Q03問11

export type Named = { name: string };

export type Aged = { age: number };

// ここに型 Member と関数 isAdultAdmin を書く
