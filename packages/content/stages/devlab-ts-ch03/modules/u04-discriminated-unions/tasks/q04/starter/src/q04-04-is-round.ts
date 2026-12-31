// 問4 図形が円か調べる
// 次の関数を書く。引数と戻り値に型注釈を付ける。Shape 型は定義済み。
//
// 型 Shape
//   kind で円、正方形、長方形を見分ける。
//
// isRound
//   引数: shape（Shape）
//   戻り値: boolean
//     kind が "circle" → true（半径が 0 でも）
//     それ以外 → false
//   例: isRound({ kind: "circle", radius: 0 }) → true
//
// 復習 問1、問2、03章Q02問3

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "rect"; width: number; height: number };

export function isRound() {}
