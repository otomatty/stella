// 問11 値や累計が初めて上限を超える位置を探す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. firstIndexOver
//   引数: numbers（readonly number[]）
//   引数: limit（number）※ 上限
//   戻り値: number
//     limit より大きい要素がある → 最初に見つかった要素の番号（0始まり）
//     該当する要素がない → -1
//   条件:
//     - function で宣言し、while で繰り返す
//     - 見つかったら break で抜ける
//   例: firstIndexOver([1, 5, 10], 4) → 1
//
// 2. exceeded
//   引数: items（readonly number[]）※ 負の数も含む
//   引数: limit（number）※ 上限
//   戻り値: number
//     累計が limit を超える → 初めて超えた位置（0始まり）
//     一度も超えない → -1
//   条件:
//     - while で先頭からの累計を並べた配列を作る
//     - 超えた位置は firstIndexOver で探す
//   例: exceeded([1, 2, 1, -5], 3) → 2
//
// 復習 問4、問5、問10、04章Q01問11、04章Q03問15

export function firstIndexOver() {}
