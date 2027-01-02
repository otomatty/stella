// 問13 指定した項目を取り除き、直近の記録も作り直す
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. without
//   引数: items（readonly string[]）
//   引数: value（string）※ 除く値
//   戻り値: string[]
//     value と同じ要素をすべて除いた新しい配列
//   条件: 元の配列を変えない
//   補足: filter が使える
//   例: without(["a", "b", "a"], "a") → ["b"]
//
// 2. updateRecent
//   引数: items（readonly string[]）※ これまでの記録
//   引数: current（string）※ 今回の項目
//   戻り値: string[]
//     current を置き直した記録の末尾から最大3件を、並び順のまま返す
//     current 以外に項目がなければ [current]
//   条件:
//     - without で current をすべて除き、末尾に1つだけ置く
//     - 元の配列を変えず、新しい配列を返す
//   例: updateRecent(["a", "b", "a", "c", "d"], "a") → ["c", "d", "a"]
//   例: updateRecent([], "x") → ["x"]
//   （図は Web の問題ページにあります）
//
// 復習 問1、問6、問10、02章Q04問9

export function without() {}
