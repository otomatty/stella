// 問15 18歳以上の管理者の名前を集める
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
// Named 型と Aged 型は定義済み。
//
// 1. 型 Member
//   名前、年齢、役割を持つ会員。役割は "admin" か "member"
//   条件: type で Named & Aged & { role: "admin" | "member" } に名前を付ける
//
// 2. isAdultAdmin
//   引数: member（Member）
//   戻り値: boolean
//     role が "admin" で18歳以上 → true
//     それ以外 → false
//   例: isAdultAdmin({ name: "山田", age: 18, role: "admin" }) → true
//
// 3. adminNames
//   引数: rows（readonly (Member | null)[]）
//   戻り値: string[]
//     isAdultAdmin が true の人の名前を入力順に並べた配列
//     該当する人がいなければ []
//   条件: null の行は除く
//   例:
//     rows: [
//       null,
//       { name: "A", age: 18, role: "admin" },
//       { name: "B", age: 27, role: "member" },
//       { name: "C", age: 17, role: "admin" },
//     ]
//     結果: ["A"]
//
// 復習 問1、問11、問13、03章Q02問17、03章Q03問11

export type Named = { name: string };

export type Aged = { age: number };

// ここから下に書く
