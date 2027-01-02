// 問11 幅と高さ、または対角の2点から長方形を作る
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. makeRect
//   引数: width（number）
//   引数: height（number）
//   戻り値: { width: number; height: number }
//     width → 引数の width
//     height → 引数の height
//   補足: 型に type で名前を付けてもよい
//   例: makeRect(3, 4) → { width: 3, height: 4 }
//
// 2. fromCorners
//   引数: a（{ x: number; y: number }）※ 1つ目の頂点
//   引数: b（{ x: number; y: number }）※ a の対角にある頂点
//   戻り値: { width: number; height: number }
//     width → 2点の x の差の絶対値
//     height → 2点の y の差の絶対値
//   条件:
//     - 長方形は makeRect で作る
//     - 2点を入れ替えても幅と高さは同じ
//     - 同じ点なら幅も高さも0
//   例: fromCorners({ x: 5, y: -1 }, { x: 2, y: 4 }) → { width: 3, height: 5 }
//   例: fromCorners({ x: 0, y: 1 }, { x: 0, y: 1 }) → { width: 0, height: 0 }
//   （図は Web の問題ページにあります）
//
// 復習 問3、問8、問10、01章Q04問4

export function makeRect() {}
