// 問18 点と点の間の距離を求める
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. distanceBetween
//   引数: { x: x1, y: y1 }（{ x: number; y: number }）※ 1つ目の点
//   引数: { x: x2, y: y2 }（{ x: number; y: number }）※ 2つ目の点
//   戻り値: number
//     2つの点を直線で結んだ距離
//   条件: 2つの点をそれぞれ引数の位置で分割代入し、x と y の名前を付け替える
//   補足: x の差と y の差をそれぞれ2乗し、合計の平方根を取る
//   例: distanceBetween({ x: 0, y: 0 }, { x: 3, y: 4 }) → 5
//
// 2. pathDistance
//   引数: { x, y }（{ x: number; y: number }）※ 最初の点
//   引数: ...points（{ x: number; y: number }[]）※ 残りの点。個数は自由
//   戻り値: number
//     残りの点がある → 渡された順に隣り合う点を結んだ距離の合計
//     残りの点がない → 0
//   条件:
//     - 最初の点は引数の位置で分割代入する
//     - 距離は distanceBetween で求める。最後の点から最初の点へは戻らない
//   例: pathDistance({ x: 1, y: 2 }, { x: 4, y: 6 }, { x: 4, y: 8 }) → 7
//   例: pathDistance({ x: 0, y: 0 }, { x: 1, y: 1 }) → Math.sqrt(2)
//
// 復習 問4、問9、問16、02章Q06問7、05章Q05問18

export function distanceBetween() {}
