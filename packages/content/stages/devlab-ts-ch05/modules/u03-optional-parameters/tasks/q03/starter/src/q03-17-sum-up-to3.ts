// 問17 渡された数値だけで合計と平均を出す
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. sumUpTo3
//   引数: a（number）
//   引数: b?（number）
//   引数: c?（number）
//   戻り値: number
//     渡された数値の合計
//   条件: 省略は ?? か === undefined で調べる。b だけの省略にも対応する
//   例: sumUpTo3(1, 2) → 3
//   例: sumUpTo3(1, undefined, 3) → 4
//
// 2. meanUpTo3
//   引数: a（number）
//   引数: b?（number）
//   引数: c?（number）
//   戻り値: number | null
//     合計が NaN、Infinity、-Infinity のいずれか → null
//     それ以外 → 合計を渡された数値の個数で割った値
//   条件:
//     - 合計には sumUpTo3 を使う
//     - 0 は個数に含める。b だけを省略したときは a と c を数える
//   例: meanUpTo3(9) → 9
//   例: meanUpTo3(8, 0) → 4
//
// 復習 問11、問15、問16、05章Q01問19、05章Q02問13

export function sumUpTo3() {}
