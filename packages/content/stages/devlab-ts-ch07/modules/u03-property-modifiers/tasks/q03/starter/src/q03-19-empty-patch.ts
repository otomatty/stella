// 問19 何も指定していない Partial<Options>（空のオブジェクト）を返す
//     例: emptyPatch() → {}
// 戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// undoPatch(original: Readonly<Options>, ...patches: Partial<Options>[]): Partial<Options>
// emptyPatch を出発点に、すべての変更を順に反映した後でも元と違う項目だけを元の値に戻すための差分を作ります。変更が途中で打ち消された項目は含めません。
// 例　undoPatch(Object.freeze({size:0,color:"",bold:false}),{size:4,color:"青"},{bold:true,color:""}) →
//   {size:0,bold:false}
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// emptyPatch（Partial）。関数は function で宣言します。
//
// 復習　問11、問14、問17、07章Q01問16、07章Q02問19

export type Options = { size: number; color: string; bold: boolean };

export function emptyPatch() {}
