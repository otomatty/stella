// 問6 options を patch（Partial<Options>）で上書きした、新しい Options を返す
//     例: patchOptions(options, { bold: true }) → bold だけ true
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// patchOptions（Partial）。関数は function で宣言します。
//
// 復習 問1、問5、07章Q01問16

export type Options = { size: number; color: string; bold: boolean };

export function patchOptions() {}
