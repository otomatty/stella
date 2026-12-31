// 問2 図形の名前を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。Shape 型は定義済み。
//
// 型 Shape
//   kind で円、正方形、長方形を見分ける。
//
// shapeName
//   引数: shape（Shape）
//   戻り値: "円" | "正方形" | "長方形"
//     kind が "circle" → "円"
//     kind が "square" → "正方形"
//     kind が "rect" → "長方形"（幅と高さが同じでも）
//   例: shapeName({ kind: "rect", width: 3, height: 3 }) → "長方形"

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "rect"; width: number; height: number };

export function shapeName() {}
