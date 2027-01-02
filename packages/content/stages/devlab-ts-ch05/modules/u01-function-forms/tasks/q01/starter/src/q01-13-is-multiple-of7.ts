// 問13 ちょうど何週かに直せる日数を拾う
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. isMultipleOf7
//   引数: n（number）
//   戻り値: boolean
//     7の倍数 → true
//     それ以外 → false
//   条件: 関数式を const に代入する
//   例: isMultipleOf7(21) → true
//
// 2. weekCounts
//   引数: days（readonly number[]）※ 日数の配列
//   戻り値: number[]
//     条件に合う日数を7で割り、入力順に並べた配列。該当なしなら []
//   条件:
//     - 関数式を const に代入する
//     - 正の日数のうち、isMultipleOf7 が true のものだけを選ぶ
//   例: weekCounts([7, 0, -14, 9, 21]) → [1, 3]
//   例: weekCounts([]) → []
//
// 復習 問7、問8、問9、02章Q04問7、04章Q01問18

export const isMultipleOf7 = function () {};
