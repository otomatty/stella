// 問8 すべての回答が同意か確かめる
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. allTrue
//   引数: ...flags（boolean[]）※ 個数は自由
//   戻り値: boolean
//     すべて true、または引数が1つもない → true
//     1つでも false がある → false
//   例: allTrue(true, true, false) → false
//
// 2. allApproved
//   引数: min（number）※ 必要な回答数。1以上の整数
//   引数: ...flags（boolean[]）※ 回答。個数は自由
//   戻り値: boolean
//     回答が min 件以上あり、すべて true → true
//     それ以外（回答が0件の場合も含む） → false
//   条件: 全員の同意を allTrue で確かめる
//   例: allApproved(2, true, true) → true
//   例: allApproved(2, true) → false
//
// 復習 問4、問5、01章Q06問8、05章Q02問8

export function allTrue() {}
