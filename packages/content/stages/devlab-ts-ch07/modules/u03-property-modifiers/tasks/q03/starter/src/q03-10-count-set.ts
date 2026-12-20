// 問10 Partial<Options> のうち、値が入っているプロパティの数を返す
//     例: countSet({ size: 1, bold: false }) → 2
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// countSet（Partial）。関数は function で宣言します。
//
// 復習 問1、問9、07章Q02問16

export type Options = { size: number; color: string; bold: boolean };

export function countSet() {}
