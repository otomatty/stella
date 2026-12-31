// 問13 null を除いて合計と平均を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. sumNonNull
//   引数: values（readonly (number | null)[]）
//   戻り値: number
//     数値がある → 数値の合計
//     数値がない → 0
//   条件: === null か !== null で調べる
//   例: sumNonNull([null]) → 0
//
// 2. meanPresent
//   引数: values（readonly (number | null)[]）
//   戻り値: number | null
//     数値がある → 合計を数値の件数で割った値
//     数値がない → null
//   条件:
//     - 合計には sumNonNull を使う
//     - 0 も件数に含める
//   例: meanPresent([0, null, 5]) → 2.5
//   （図は Web の問題ページにあります）
//
// 復習 問10、問11、問12、02章Q04問14、03章Q01問20

export function sumNonNull() {}
