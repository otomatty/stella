// 問18 指定した範囲に入る数を数える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. countInRange
//   引数: numbers（readonly number[]）
//   引数: min（number）※ 下限
//   引数: max（number）※ 上限
//   戻り値: number
//     min 以上 max 以下の要素の数。空の配列なら 0
//   条件:
//     - function で宣言し、for か for-of で繰り返す
//     - map、filter、reduce、forEach は使わない
//   例: countInRange([1, 5, 10, 15], 5, 10) → 2
//
// 2. histogram
//   引数: values（readonly number[]）
//   引数: ranges（readonly [number, number][]）※ 範囲の両端を組にした配列
//   戻り値: number[]
//     各範囲に入る要素の数を、範囲の入力順に並べた配列
//     ranges が空なら []
//   条件:
//     - 両端を含めて countInRange で数える
//     - 両端の値が逆順なら入れ替えて数える
//     - 重なる範囲に入る要素は、それぞれの範囲で数える
//   例: histogram([0, 1, 2, 2, 3], [[0, 2], [3, 2], [2, 2]]) → [4, 3, 2]
//
// 復習 問7、問11、問17、02章Q06問15、04章Q01問12

export function countInRange() {}
