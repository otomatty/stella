// 問14 a と b で値が違うプロパティだけを、b の値で持つ Partial<Options> を返す
//     例: diffOptions(a, { ...a, size: 20 }) → { size: 20 }
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// diffOptions（Partial）。関数は function で宣言します。
//
// 復習 問5、問6、問10、07章Q02問14

export type Options = { size: number; color: string; bold: boolean };

export function diffOptions() {}
