// 問5 width × height を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Box 型と Paper 型は定義済み。
//
// faceArea
//   引数: x（{ width: number; height: number }）
//   戻り値: number
//     width × height
//   条件: 幅と高さがあれば、Box や Paper のように形が違っても受け取る
//   例: faceArea({ width: 210, height: 297 }) → 62370
//   例: faceArea({ width: 4, height: 2.5 }) → 10
//
// 復習 問1、02章Q01問10

export type Box = { width: number; height: number; depth: number };

export type Paper = { width: number; height: number };

export function faceArea() {}
