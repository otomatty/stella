// 問16 3教科の合計点を求め、平均点で成績を評価する
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. scoreTotal
//   引数: score（{ math: number; english: number; science: number }）※ 数学、英語、理科の点数
//   戻り値: number
//     3教科の合計点
//   補足: 型に type で名前を付けてもよい
//   例: scoreTotal({ math: 80, english: 70, science: 90 }) → 240
//
// 2. scoreGrade
//   引数: score（{ math: number; english: number; science: number }）※ 数学、英語、理科の点数
//   戻り値: "A" | "B" | "C"
//     平均が80点以上 → "A"
//     平均が60点以上80点未満 → "B"
//     平均が60点未満 → "C"
//   条件:
//     - 合計は scoreTotal で求める
//     - 平均を整数に四捨五入してから評価する
//   例: scoreGrade({ math: 80, english: 80, science: 79 }) → "A"
//   例: scoreGrade({ math: 70, english: 60, science: 50 }) → "B"
//   （図は Web の問題ページにあります）
//
// 復習 問6、問9、問14、01章Q04問1、01章Q07問6

export function scoreTotal() {}
