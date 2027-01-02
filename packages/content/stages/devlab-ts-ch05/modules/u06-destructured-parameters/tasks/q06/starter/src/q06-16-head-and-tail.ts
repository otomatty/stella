// 問16 配列を先頭と残りに分ける
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. headAndTail
//   引数: [head, ...tail]（readonly number[]）
//   戻り値: { head: number | undefined; tail: number[] }
//     head → 先頭の要素。空の配列なら undefined
//     tail → 2番目以降の要素。なければ []
//   条件: 引数の位置で分割代入する
//   例: headAndTail([1, 2, 3]) → { head: 1, tail: [2, 3] }
//
// 2. sumTails
//   引数: ...rows（(readonly number[])[]）※ 個数は自由
//   戻り値: number[]
//     行ごとに、先頭を除いた要素を合計した配列
//     空の行と1件だけの行は 0。行がなければ []
//   条件: 各行を headAndTail で分ける
//   例: sumTails([9, 2, 3], [2], [], [1, -1]) → [5, 0, 0, -1]
//
// 復習 問7、問8、問11、05章Q02問13、05章Q05問18

export function headAndTail() {}
