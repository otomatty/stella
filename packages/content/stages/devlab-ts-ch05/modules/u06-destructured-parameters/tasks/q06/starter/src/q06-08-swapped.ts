// 問8 2つの値の並びを入れ替える
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. swapped
//   引数: [a, b]（[number, number]）
//   戻り値: [number, number]
//     b、a の順に並べたタプル
//   条件: 引数の位置で分割代入する
//   例: swapped([1, 2]) → [2, 1]
//
// 2. translatedYX
//   引数: [x, y]（[number, number]）※ 元の座標
//   引数: [dx, dy]（[number, number]）※ 各方向に足す量
//   戻り値: [number, number]
//     移動後の座標を [y + dy, x + dx] の順に並べたタプル
//   条件:
//     - 2つの引数をどちらも引数の位置で分割代入する
//     - [x + dx, y + dy] を求め、swapped で順序を入れ替える
//   例: translatedYX([1, 2], [3, -2]) → [0, 4]
//
// 復習 問4、問7、02章Q06問5

export function swapped() {}
