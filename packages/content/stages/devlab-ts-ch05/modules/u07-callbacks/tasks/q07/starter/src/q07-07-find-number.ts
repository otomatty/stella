// 問7 条件に合う最初の数値を探す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. findNumber
//   引数: numbers（readonly number[]）
//   引数: predicate（(n: number) => boolean）※ 先頭から順に、各要素を1回ずつ判定する
//   戻り値: number | undefined
//     判定が true の最初の要素。なければ undefined
//   条件:
//     - function で宣言し、for か for-of の中で predicate を呼ぶ
//     - 最初に true が出たところで呼ぶのをやめる
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: findNumber([1, 5, 8], (n) => n > 4) → 5
//
// 2. firstOr
//   引数: numbers（readonly number[]）
//   引数: predicate（(n: number) => boolean）※ findNumber に渡す判定
//   引数: fallback（number）※ 一致する要素がないときに使う値
//   戻り値: number
//     findNumber の結果が数値 → その数値（0 もそのまま）
//     findNumber の結果が undefined → fallback（空の配列も含む）
//   条件: findNumber を呼び、最初の一致より後では predicate を呼ばない
//   例: firstOr([1, 0, -1], (n) => n <= 0, 8) → 0
//
// 復習 問5、問6、03章Q03問4、05章Q03問11

export function findNumber() {}
