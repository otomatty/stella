// 問7 Profile の足りないところを、email は ""、age は 0 で補って Required<Profile> を返す
//     例: completeProfile({ name: "山田" }) → { name: "山田", email: "", age: 0 }
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// completeProfile（Required）。関数は function で宣言します。
//
// 復習 問2、問4、07章Q01問14

export type Profile = { name: string; email?: string; age?: number };

export function completeProfile() {}
