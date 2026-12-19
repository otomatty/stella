// 問9 email と age の両方があれば true。戻り値の型は profile is Required<Profile>
//     例: isComplete({ name: "山田" }) → false
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// isComplete（Required）。関数は function で宣言します。
//
// 復習　問2、問7、05章Q09問4、07章Q01問17

export type Profile = { name: string; email?: string; age?: number };

export function isComplete() {}
