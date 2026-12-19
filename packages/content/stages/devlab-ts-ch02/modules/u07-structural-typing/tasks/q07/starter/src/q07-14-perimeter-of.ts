// 問14 周りの長さ（(width + height) × 2）を返す
//     例: perimeterOf({ width: 3, height: 4 }) → 14
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// frameTotal(shapes: readonly { width: number; height: number }[]): number
// 各図形の共通の2辺だけを受け取り、perimeterOf で求めた周の長さを合計します。空なら0です。
// 例　frameTotal([{width:2,height:5},{width:1,height:3}]) → 22
//
// 復習　問5、問6、問12、02章Q01問10、02章Q04問1

export type Box = { width: number; height: number; depth: number };

export type Paper = { width: number; height: number };

export function perimeterOf() {}
