// 問17 行ごとに並んだ数を取り出し、行の合計も求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. flatten
//   引数: nested（readonly (readonly number[])[]）
//   戻り値: number[]
//     行と行内の順を保って、すべての要素を並べた配列
//     要素がなければ []
//   条件:
//     - function で宣言し、2重の for-of で繰り返す
//     - map、filter、reduce、forEach は使わない
//   例: flatten([[1, 2], [3], []]) → [1, 2, 3]
//
// 2. rowTotals
//   引数: rows（readonly (readonly number[])[]）
//   引数: min（number）※ 合計に含める値の下限
//   戻り値: number[]
//     行ごとに min 以上の値だけを合計し、行の順に並べた配列
//     空行や対象の値がない行の合計は 0。行がなければ []
//   条件: 行と行内の値をたどる2重の繰り返しを使う
//   例: rowTotals([[2, 1, 2], [], [8, -2]], 2) → [4, 0, 8]
//
// 復習 問8、問15、問16、03章Q01問14、04章Q01問12

export function flatten() {}
