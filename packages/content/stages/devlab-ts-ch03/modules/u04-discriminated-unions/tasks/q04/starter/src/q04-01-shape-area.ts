// 問1 図形の面積を求める
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Shape 型は定義済み（kind で円・正方形・長方形を見分ける）。
//
// shapeArea
//   引数: shape（Shape）
//   戻り値: number
//     kind が "circle" → Math.PI × 半径 × 半径
//     kind が "square" → 一辺 × 一辺
//     kind が "rect" → 幅 × 高さ
//   条件: 寸法に小数があってもそのまま計算する
//   例: shapeArea({ kind: "rect", width: 1.5, height: 4 }) → 6
//   （図は Web の問題ページにあります）

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "rect"; width: number; height: number };

export function shapeArea() {}
