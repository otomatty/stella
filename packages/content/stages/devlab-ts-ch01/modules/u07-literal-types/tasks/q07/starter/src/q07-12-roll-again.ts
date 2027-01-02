// 問12 サイコロをもう一度振れるかを調べる
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. rollAgain
//   引数: face（1 | 2 | 3 | 4 | 5 | 6）※ サイコロの目
//   戻り値: boolean
//     face が6 → true
//     それ以外 → false
//   条件: 引数の型はリテラル型を | でつなぐ
//   例: rollAgain(6) → true
//   例: rollAgain(1) → false
//
// 2. turn
//   引数: face（1 | 2 | 3 | 4 | 5 | 6）※ サイコロの目
//   引数: rolls（number）※ 今回を含めて振った回数。1以上の整数
//   戻り値: "続行" | "交代"
//     rollAgain が true で rolls が3回未満 → "続行"
//     それ以外 → "交代"
//   例: turn(6, 2) → "続行"
//   例: turn(6, 3) → "交代"
//
// 復習 問3、問7、問10、01章Q06問8

export function rollAgain() {}
