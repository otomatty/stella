// 問18 正の数だけを足し、上限を超える手前で止める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. sumPositives
//   引数: numbers（readonly number[]）
//   戻り値: number
//     正の数の合計。正の数がなければ 0
//   条件:
//     - function で宣言する
//     - 0 以下は continue で飛ばす
//   例: sumPositives([3, -1, 0, 5]) → 8
//
// 2. sumUntilLimit
//   引数: values（readonly number[]）
//   引数: limit（number）※ 合計の上限。0以上
//   戻り値: number
//     先頭から足した正の数の合計。1つも足せなければ 0
//   条件:
//     - 0 以下は continue で飛ばす
//     - 次の正の数を足すと limit を超えるなら、その数を足す前に break する
//   例: sumUntilLimit([2, -4, 3, 7, 1], 6) → 5
//   例: sumUntilLimit([3, 2, 1], 5) → 5
//
// 復習 問5、問11、問17、04章Q01問7、04章Q03問15

export function sumPositives() {}
