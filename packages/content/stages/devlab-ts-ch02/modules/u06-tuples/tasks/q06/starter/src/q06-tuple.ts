// 問題
// 座標を表す型を作り、点を囲む長方形の中心と移動距離を求める。
// 型を1つ、関数を4つ書く。すべて export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. 型 Point
//   x、y の順に2つの数値を持つタプル
//
// 2. distance
//   引数: a（Point）※ 1つ目の点
//   引数: b（Point）※ 2つ目の点
//   戻り値: number
//     2点間の距離。同じ点なら0
//   補足: Math.hypot または Math.sqrt が使える
//   例: distance([0, 0], [3, 4]) → 5
//   例: distance([1, 1], [1, 1]) → 0
//
// 3. midpoint
//   引数: a（Point）※ 1つ目の点
//   引数: b（Point）※ 2つ目の点
//   戻り値: Point
//     2点の中点（x 同士の平均と y 同士の平均）
//   条件: 座標の取り出しに配列の分割代入を使う
//   例: midpoint([0, 0], [4, 2]) → [2, 1]
//
// 4. minMax
//   引数: numbers（readonly number[]）
//   戻り値: [number, number]
//     配列が空 → Error を投げる（メッセージは自由）
//     それ以外 → [最小値, 最大値]（1件なら両方ともその値）
//   補足: 戻り値の型注釈を書かないと、どんな型に推論されるかも確かめておく
//   例: minMax([3, 1, 2]) → [1, 3]
//   例: minMax([7]) → [7, 7]
//
// 5. route
//   引数: points（readonly Point[]）
//   戻り値: { center: Point; length: number }
//     center → 全点を囲む、座標軸に平行な最小の長方形の中心
//     length → 点を入力順につないだ距離の合計（1点なら0）
//   条件:
//     - 配列が空なら Error を投げる（メッセージは自由）
//     - x と y の最小値・最大値は、それぞれ minMax で求める
//     - 長方形の対角の両端を midpoint に渡して中心を求める
//     - 連続する点の距離は distance で求める
//     - 最後の点から先頭の点へは戻らない
//   例: route([[0, 0], [3, 4], [3, 0]]) → { center: [1.5, 2], length: 9 }
//   例: route([[-1, 2]]) → { center: [-1, 2], length: 0 }
//   （図は Web の問題ページにあります）
//
// 復習 問7、問16、問19、02章Q01問11、02章Q04問12、02章Q05問3

export type Point = unknown;

export function distance() {}

export function midpoint() {}

export function minMax() {}
