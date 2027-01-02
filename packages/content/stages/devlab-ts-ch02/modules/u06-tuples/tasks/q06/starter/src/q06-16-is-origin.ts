// 問16 原点を見分け、移動後に原点にいた回数を数える
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isOrigin
//   引数: point（[number, number]）※ 座標 [x, y]
//   戻り値: boolean
//     x と y がどちらも0 → true
//     それ以外 → false
//   補足: タプルの要素は配列の分割代入で取り出せる
//   例: isOrigin([0, 0]) → true
//   例: isOrigin([0, 1]) → false
//
// 2. returnCount
//   引数: steps（readonly [number, number][]）※ x と y の移動量の配列
//   戻り値: number
//     1歩ごとに調べて原点だった回数。steps が空なら0
//   条件:
//     - 原点 [0, 0] から始め、移動量を入力順に足す
//     - 最初の位置は数えず、移動するたびに isOrigin で調べる
//     - [0, 0] の移動量も1歩として扱う
//   例: returnCount([[1, 2], [-1, -2], [0, 0]]) → 2
//   例: returnCount([[1, 2], [0, 0]]) → 0
//   （図は Web の問題ページにあります）
//
// 復習 問5、問6、問14、02章Q04問1

export function isOrigin() {}
