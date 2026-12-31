// 問7 図形の面積と合計を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Shape 型は定義済み（kind で円・正方形を見分ける）。
// assertNever は定義済み。
//
// 1. shapeArea
//   引数: shape（Shape）
//   戻り値: number
//     "circle" → Math.PI × 半径 × 半径
//     "square" → 1辺 × 1辺
//   条件:
//     - function で宣言し、shape.kind を switch で分ける
//     - default では shape をそのまま assertNever に渡し、その結果を返す
//   例: shapeArea({ kind: "square", size: 3 }) → 9
//
// 2. shapeTotal
//   引数: shapes（readonly Shape[]）
//   戻り値: number
//     shapeArea で求めた面積の合計。空の配列なら 0
//   条件: 入力順に足す
//   例: shapeTotal([{ kind: "circle", radius: 1 }, { kind: "square", size: 3 }]) → Math.PI + 9
//
// 復習 問5、問6、03章Q04問1、04章Q03問1

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Shape = { kind: "circle"; radius: number } | { kind: "square"; size: number };

export function shapeArea() {}
