// 問17 先頭の文字列が最も長い行を探す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. firstItemLength
//   引数: value（unknown）
//   戻り値: number
//     配列で最初の要素が文字列 → その文字数
//     それ以外 → 0
//   条件: 配列かどうかは Array.isArray で確かめる
//   例: firstItemLength([1, "abc"]) → 0
//
// 2. longestHead
//   引数: rows（readonly unknown[]）
//   戻り値: number | null
//     文字数が正の行がある → 最長の行の位置（0始まり）
//     該当する行がない → null
//   条件:
//     - 各行の文字数は firstItemLength で求める
//     - 同じ長さなら入力順で最初の行を選ぶ
//   例: longestHead([1, ["ab"], ["cd", "long"], null]) → 1
//   例: longestHead([[], [0], [""], "x"]) → null
//
// 復習 問9、問11、問14、04章Q03問4、04章Q04問10

export function firstItemLength() {}
