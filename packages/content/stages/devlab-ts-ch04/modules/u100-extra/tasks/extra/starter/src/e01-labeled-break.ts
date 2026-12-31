// 問題
// break だけで抜けられるのは、いちばん内側のループまで。
// 外側のループに outer: と付けると、break outer で外側まで抜けられる。
// 関数を3つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. findPair
//   引数: numbers（readonly number[]）
//   引数: target（number）※ 2つの要素を足したときの目標
//   戻り値: [number, number] | undefined
//     合計が target の組がある → 最初に見つかった [i, j]（i < j、0始まり）
//     組がない → undefined
//   条件:
//     - i が小さい順に調べ、同じ i では j が小さい順に調べる
//     - 位置が異なれば、同じ値も組にできる
//     - 2重のループを使い、見つけたらラベル付き break で抜ける
//   例: findPair([1, 4, 6, 3], 7) → [0, 2]
//   例: findPair([5, 5], 10) → [0, 1]
//
// 2. findInGrid
//   引数: grid（readonly (readonly number[])[]）
//   引数: value（number）※ 探す値
//   戻り値: [number, number] | undefined
//     value がある → 最初に見つかった位置 [行, 列]（0始まり）
//     value がない → undefined
//   条件:
//     - 行は上から、各行の列は左から調べる
//     - 2重のループを使い、見つけたらラベル付き break で抜ける
//   例: findInGrid([[1, 2], [3, 4]], 3) → [1, 0]
//
// 3. firstPairRow
//   引数: grid（readonly (readonly number[])[]）
//   引数: target（number）※ 2つの要素を足したときの目標
//   戻り値: [number, number, number] | undefined
//     組がある → 最初に見つかった [行, 左の列, 右の列]（0始まり）
//     組がない → undefined
//   条件: 上の行から1行ずつ findPair を使う。同じ行の値だけを組にする
//   例: firstPairRow([[1], [2, 2, 2], [1, 3]], 4) → [1, 0, 1]
//
// 復習 04章Q03問16、04章Q03問17、04章Q04問11、04章Q04問19

export function findPair() {}

export function findInGrid() {}
