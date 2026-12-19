// 問題
// 1. 図形を表す型 Shape を、次の3つのユニオン型として定義して export してください。
//    kind プロパティで、どの図形かを見分けられるようにする
//    - 円:     kind が "circle"、radius（半径）
//    - 長方形: kind が "rect"、width、height
//    - 三角形: kind が "triangle"、base（底辺）、height
//
// 2. area(shape) を書いてください。面積を返す
//    円は Math.PI × 半径 × 半径、三角形は 底辺 × 高さ ÷ 2
//
// 3. describeShape(shape) を書いてください
//    例: 円（半径 2）、長方形（3 × 4）、三角形（底辺 3・高さ 4）
//
// switch を使うときは、すべての kind の case を書くこと（switch は04章で詳しく扱う）
//
// 追加する関数も同じファイルから export します。
// largestShape(shapes: readonly (Shape | null)[], minimum: number): { label: string; area: number } | null
// 欠測と面積が minimum 未満のものを除き、面積最大の図形を1つ返します。同率なら先頭、対象なしなら null。
// area と describeShape を使い、面積は比較後に小数第1位まで四捨五入します。
// 例　largestShape([null,{kind:"triangle",base:2,height:3},{kind:"circle",radius:1}],3) →
//   {label:"円（半径 1）",area:3.1}
//
// 復習　問1、問5、問20、03章Q01問14、03章Q02問17、03章Q03問13

export type Shape = unknown;

export function area() {}

export function describeShape() {}
