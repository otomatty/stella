// 問15 累計を並べ、最初に予算を超える位置を探す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. runningTotal
//   引数: numbers（readonly number[]）
//   戻り値: number[]
//     各位置までの、先頭からの合計を並べた配列。空の配列なら []
//   条件:
//     - function で宣言し、for か for-of で繰り返す
//     - map、filter、reduce、forEach は使わない
//   例: runningTotal([1, 2, 3]) → [1, 3, 6]
//
// 2. firstOver
//   引数: costs（readonly number[]）※ 費用の配列。負の値も含む
//   引数: limit（number）※ 予算
//   戻り値: number | null
//     累計が limit より大きくなる → 最初に超えた位置（0始まり）
//     一度も超えない → null
//   条件: 累計は runningTotal で求める
//   例: firstOver([1, 2, 3], 3) → 2
//   例: firstOver([5, -3], 4) → 0
//
// 復習 問1、問7、問13、02章Q04問1、04章Q01問7

export function runningTotal() {}
