// 問12 2つの配列をつなぎ、正の数だけを並べた配列も作る
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. concatBoth
//   引数: a（readonly number[]）※ 前に置く配列
//   引数: b（readonly number[]）※ 後ろに置く配列
//   戻り値: number[]
//     a、b の順につないだ新しい配列
//   条件:
//     - スプレッド構文を使う
//     - 元の配列を変えない
//   例: concatBoth([1, 2], [3]) → [1, 2, 3]
//
// 2. mergePositive
//   引数: a（readonly number[]）
//   引数: b（readonly number[]）
//   戻り値: number[]
//     0より大きい数を大きい順に並べた新しい配列
//     0より大きい数が1つもなければ []
//   条件:
//     - concatBoth でつなぐ
//     - 元の配列を変えない
//     - 同じ値もすべて残す
//   例: mergePositive([2, 10, -1], [0, 3, 2]) → [10, 3, 2, 2]
//   例: mergePositive([], [-1]) → []
//
// 復習 問2、問6、問9、02章Q03問19、02章Q04問7

export function concatBoth() {}
