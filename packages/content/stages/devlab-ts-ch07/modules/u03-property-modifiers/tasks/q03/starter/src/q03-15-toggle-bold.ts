// 問15 Readonly<Options> を受け取り、bold を反転した新しい Options を返す
//     例: toggleBold({ size: 12, color: "black", bold: false }).bold → true
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// switchBold(input: Readonly<Options>, n: number): Readonly<Options>[]
// toggleBold で太字の切り替えを n 回繰り返し、各回の結果を凍結して操作順に返します。n は0以上の整数です。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// toggleBold（Readonly）。関数は function で宣言します。
//
// 復習 問8、問10、問11、07章Q01問16、07章Q02問14

export type Options = { size: number; color: string; bold: boolean };

export function toggleBold() {}
