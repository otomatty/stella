// 問14 読み取り専用の点から移動後の座標を作る
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. frozenPoint
//   引数: x（number）
//   引数: y（number）
//   戻り値: { readonly x: number; readonly y: number }
//     x → 引数の x
//     y → 引数の y
//   条件: どちらも読み取り専用。0、負の数、小数もそのまま使う
//   例: frozenPoint(1, 2) → { x: 1, y: 2 }
//   例: frozenPoint(-1.5, 0) → { x: -1.5, y: 0 }
//
// 2. offsetPoint
//   引数: point（{ readonly x: number; readonly y: number }）
//   引数: change（{ dx?: number; dy?: number }）※ x と y それぞれの移動量
//   戻り値: { readonly x: number; readonly y: number }
//     x → 元の x に dx を足した値
//     y → 元の y に dy を足した値
//   条件:
//     - 省略された軸の移動量は0として扱う
//     - 元の座標を変えない
//     - 移動量が両方0でも、frozenPoint で新しい点を作る
//   例: offsetPoint({ x: 1, y: 2 }, { dy: -3 }) → { x: 1, y: -1 }
//   例: offsetPoint({ x: 3, y: 4 }, {}) → { x: 3, y: 4 }
//
// 復習 問4、問7、02章Q01問3

export function frozenPoint() {}
