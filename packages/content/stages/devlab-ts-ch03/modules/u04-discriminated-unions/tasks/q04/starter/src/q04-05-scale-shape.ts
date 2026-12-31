// 問5 図形を拡大・縮小する
// 次の関数を書く。引数と戻り値に型注釈を付ける。Shape 型は定義済み。
//
// 型 Shape
//   kind で円、正方形、長方形を見分ける。
//
// scaleShape
//   引数: shape（Shape）
//   引数: k（number） ※ 寸法に掛ける倍率
//   戻り値: Shape
//     kind が "circle" → 半径を k 倍した円
//     kind が "square" → 一辺を k 倍した正方形
//     kind が "rect" → 幅と高さをそれぞれ k 倍した長方形
//   条件:
//     - 元の図形を変えず、新しいオブジェクトを返す
//     - 小数を丸めない
//   例:
//     shape: { kind: "rect", width: 2, height: 5 }
//     k: 0.5
//     結果: { kind: "rect", width: 1, height: 2.5 }
//
// 復習 問1、問3、02章Q03問2

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "rect"; width: number; height: number };

export function scaleShape() {}
