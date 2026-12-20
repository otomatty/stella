// 問16 Partial<Options> の size を返す。なければ fallback
//     例: sizeOr({}, 16) → 16
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// selectSize(patches: readonly Partial<Options>[], fallback: number, accept: (size: number) => boolean): number
// 指定された size だけを順に検査し、条件を通った最後の値を選びます。
// 該当なしは sizeOr で fallback を使います。0も検査します。
// 例 selectSize([{size:4},{color:""}, {size:0},{size:9}],12,n=>n<=4) → 0
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// sizeOr（Partial）。関数は function で宣言します。
//
// 復習 問7、問10、問14、07章Q01問16、07章Q02問13

export type Options = { size: number; color: string; bold: boolean };

export function sizeOr() {}
