// 問14 図形の周りの長さを求め、複数の図形の分を合計する
// 関数を2つ書く。どちらも export する。
// Box 型と Paper 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. perimeterOf
//   引数: x（{ width: number; height: number }）
//   戻り値: number
//     (width + height) × 2
//   条件: Box と Paper のどちらも受け取る
//   例: perimeterOf({ width: 3, height: 4 }) → 14
//
// 2. frameTotal
//   引数: shapes（readonly { width: number; height: number }[]）
//   戻り値: number
//     perimeterOf で求めた周りの長さの合計。空の配列なら0
//   条件: 幅と高ささえあれば、奥行きなどの項目があっても受け取る
//   例: frameTotal([{ width: 2, height: 5 }, { width: 1, height: 3 }]) → 22
//   例: frameTotal([]) → 0
//
// 復習 問5、問6、問12、02章Q01問10、02章Q04問1

export type Box = { width: number; height: number; depth: number };

export type Paper = { width: number; height: number };

export function perimeterOf() {}
