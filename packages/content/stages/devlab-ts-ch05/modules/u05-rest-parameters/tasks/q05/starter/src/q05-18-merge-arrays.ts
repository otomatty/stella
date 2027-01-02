// 問18 複数の配列を1つにつなぐ
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. mergeArrays
//   引数: ...arrays（(readonly number[])[]）※ 個数は自由
//   戻り値: number[]
//     配列を受け取った順につないだ配列。各配列の要素の順も保つ
//     引数が1つもない → []
//   例: mergeArrays([1, 2], [3], []) → [1, 2, 3]
//
// 2. mergedMean
//   引数: lower（number）※ 平均に含める値の下限
//   引数: ...groups（(readonly number[])[]）※ 個数は自由
//   戻り値: number | undefined
//     lower 以上の値がある → 該当する値の平均
//     該当する値がない（配列が0個の場合も含む） → undefined
//   条件: mergeArrays で配列をつなぐ
//   例: mergedMean(0, [0, -1], [], [3, 6]) → 3
//
// 復習 問7、問16、問17、05章Q02問13、05章Q04問7

export function mergeArrays() {}
