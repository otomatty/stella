// 問5 一部だけ指定した Partial<Options> を受け取り、足りないところを DEFAULT_OPTIONS で補った Options を返す
//     例: withDefaults({ size: 20 }) → { size: 20, color: "black", bold: false }
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// withDefaults（Partial）。関数は function で宣言します。
//
// 復習　問1、問3、07章Q01問16

export type Options = { size: number; color: string; bold: boolean };

export const DEFAULT_OPTIONS: Options = { size: 12, color: "black", bold: false };

export function withDefaults() {}
