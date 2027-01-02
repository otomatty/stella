// 問8 座標のタプルを作り、2点の間の移動量を表す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. toPoint
//   引数: x（number）
//   引数: y（number）
//   戻り値: [number, number]
//     x、y の順に並べたタプル
//   例: toPoint(1, 2) → [1, 2]
//
// 2. relativePoint
//   引数: origin（{ readonly x: number; readonly y: number }）※ 基準点
//   引数: target（{ readonly x: number; readonly y: number }）※ 目標の点
//   戻り値: [number, number]
//     x と y それぞれで、目標の値から基準点の値を引いた移動量
//     x、y の順に並べる。同じ点なら [0, 0]
//   条件:
//     - function で宣言する
//     - target の x と y は分割代入で取り出す
//     - 移動量のタプルは toPoint で作る
//     - 元の2点のオブジェクトを変えない
//   例: relativePoint({ x: 3, y: 2 }, { x: 1, y: 7 }) → [-2, 5]
//   例: relativePoint({ x: 0, y: 1 }, { x: 0, y: 1 }) → [0, 0]
//   （図は Web の問題ページにあります）
//
// 復習 問5、問6、02章Q01問3、02章Q02問15、02章Q03問6

export function toPoint() {}
