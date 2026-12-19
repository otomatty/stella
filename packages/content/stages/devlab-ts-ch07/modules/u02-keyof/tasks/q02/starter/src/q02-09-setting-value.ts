// 問9 SETTINGS の key の値を返す。key の型は keyof typeof SETTINGS、戻り値は string | number | boolean
//     例: settingValue("fontSize") → 14
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// settingValue（keyof・typeof SETTINGS）。関数は function で宣言します。
//
// 復習　問3、問7、07章Q01問3

export const SETTINGS = { theme: "light", fontSize: 14, beta: false };

export function settingValue() {}
