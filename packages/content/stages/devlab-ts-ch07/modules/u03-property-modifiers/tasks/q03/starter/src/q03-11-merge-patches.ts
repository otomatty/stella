// 問11 いくつかの Partial<Options> を、前から順に重ねた Partial<Options> を返す（残余引数で受け取る）
//     例: mergePatches({ size: 1 }, { size: 2, bold: true }) → { size: 2, bold: true }
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// preview(base: Readonly<Options>, ...patches: Partial<Options>[]): Readonly<Options>
// mergePatches で変更をまとめて base に上書きし、Object.freeze した新しい設定を返します。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// mergePatches（Partial）。関数は function で宣言します。
//
// 復習 問6、問8、問10、05章Q05問18、07章Q01問16

export type Options = { size: number; color: string; bold: boolean };

export function mergePatches() {}
