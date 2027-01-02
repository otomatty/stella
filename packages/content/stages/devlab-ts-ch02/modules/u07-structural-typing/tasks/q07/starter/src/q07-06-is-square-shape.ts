// 問6 width と height が同じなら true
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Box 型と Paper 型は定義済み。
//
// isSquareShape
//   引数: x（{ width: number; height: number }）
//   戻り値: boolean
//     width と height が同じ → true
//     それ以外 → false
//   条件: 幅と高さがあれば、Box や Paper のように形が違っても受け取る
//   例: isSquareShape({ width: 5, height: 5 }) → true
//   例: isSquareShape({ width: 210, height: 297 }) → false
//
// 復習 問4、問5、01章Q06問8

export type Box = { width: number; height: number; depth: number };

export type Paper = { width: number; height: number };

export function isSquareShape() {}
