// 問17 Readonly<Options> を "12px black" の形にする。bold が true なら後ろに " 太字" を付ける
//     例: describeOptions({ size: 12, color: "black", bold: true }) → "12px black 太字"
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// descriptions(start: Readonly<Options>, changes: readonly Partial<Options>[]): string[]
// 変更を順に積み重ね、表示が直前と変わったときだけ describeOptions の結果を並べます。最初の表示は含めません。
// 例　descriptions(Object.freeze({size:12,color:"red",bold:true}),[{size:0},{},{bold:false},
//   {color:"黒"}]) → ["0px red 太字","0px red","0px 黒"]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// describeOptions（Readonly）。関数は function で宣言します。
//
// 復習　問6、問14、問15、07章Q01問16、07章Q02問19

export type Options = { size: number; color: string; bold: boolean };

export function describeOptions() {}
