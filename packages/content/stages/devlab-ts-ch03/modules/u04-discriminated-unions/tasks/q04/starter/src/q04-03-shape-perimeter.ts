// 問3 図形の周りの長さを求める
// 次の関数を書く。引数と戻り値に型注釈を付ける。Shape 型は定義済み。
//
// 型 Shape
//   kind で円、正方形、長方形を見分ける。
//
// shapePerimeter
//   引数: shape（Shape）
//   戻り値: number
//     kind が "circle" → 2 × Math.PI × 半径
//     kind が "square" → 一辺 × 4
//     kind が "rect" → （幅 + 高さ）× 2
//   条件: 小数を丸めない
//   例: shapePerimeter({ kind: "rect", width: 1.5, height: 4 }) → 11
//
// 復習 問1、問2、02章Q07問14

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "rect"; width: number; height: number };

export function shapePerimeter() {}
