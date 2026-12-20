// 問7 面積を返す。円は Math.PI × 半径 × 半径
//     例: shapeArea({ kind: "square", size: 3 }) → 9
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
//
// 追加する関数も同じファイルから export します。
// shapeTotal(shapes: readonly Shape[]): number
// shapeArea の結果を入力順に合計します。空なら0です。
// 例 shapeTotal([{kind:"circle",radius:1},{kind:"square",size:3}]) → (Math.PI+9)
// shapeArea は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習 問5、問6、03章Q04問1、04章Q03問1

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Shape = { kind: "circle"; radius: number } | { kind: "square"; size: number };

export function shapeArea() {}
