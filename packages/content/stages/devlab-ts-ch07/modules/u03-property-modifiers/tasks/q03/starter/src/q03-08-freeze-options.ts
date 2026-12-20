// 問8 options のコピーを Object.freeze して、Readonly<Options> として返す
//     例: freezeOptions(options) → 書き換えられない Options
// 引数と戻り値に型注釈を付けます。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// freezeOptions（Readonly）。関数は function で宣言します。
//
// 復習 問3、問6、07章Q01問14

export type Options = { size: number; color: string; bold: boolean };

export function freezeOptions() {}
