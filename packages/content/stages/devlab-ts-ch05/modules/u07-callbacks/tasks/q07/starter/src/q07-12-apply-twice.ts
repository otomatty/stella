// 問12 同じ変換を続けて2回かける
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. applyTwice
//   引数: fn（(n: number) => number）※ 最初は x、次は1回目の結果を受け取る
//   引数: x（number）
//   戻り値: number
//     fn を2回呼んだうちの、2回目の結果
//   例: applyTwice((n) => n + 3, 1) → 7
//
// 2. twiceEach
//   引数: items（readonly number[]）
//   引数: fn（(n: number) => number）※ 各要素に続けて2回使う変換
//   戻り値: number[]
//     applyTwice の結果を入力順に並べた配列。空の配列なら []
//   条件:
//     - 先頭から順に、1つの要素を変換し終えてから次の要素に進む
//     - 各要素の変換に applyTwice を使い、元の配列は変えない
//   例: twiceEach([2, -1], (n) => n * 2) → [8, -4]
//
// 復習 問1、問9、問10、05章Q01問2、05章Q02問5

export function applyTwice() {}
