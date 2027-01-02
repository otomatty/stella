// 問13 各行で最初に出てくる負の数を探す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. firstNegative
//   引数: numbers（readonly number[]）
//   戻り値: number | undefined
//     負の数がある → 最初に出てくる負の数
//     負の数がない → undefined
//   条件:
//     - function で宣言し、for か for-of で繰り返す
//     - 負の数が見つかった時点で繰り返しを終える
//     - map、filter、reduce、forEach は使わない
//   例: firstNegative([3, -1, -5]) → -1
//
// 2. negativeRows
//   引数: rows（readonly (readonly number[])[]）
//   戻り値: { row: number; value: number }[]
//     負の数が見つかった行だけを入力順に並べる。該当する行がなければ []
//     row → 行番号（1から数える）
//     value → 行で最初に見つかった負の数
//   条件:
//     - 負の数は firstNegative で探す
//     - 空の行も行番号に数える
//     - 入力は変更しない
//   例: negativeRows([[2, 0], [], [5, -1, -4], [-3]]) → [{ row: 3, value: -1 }, { row: 4, value: -3 }]
//
// 復習 問3、問4、問7、04章Q01問7

export function firstNegative() {}
