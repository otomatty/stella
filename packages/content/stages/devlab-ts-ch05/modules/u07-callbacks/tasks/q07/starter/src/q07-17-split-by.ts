// 問17 条件に合う数値と残りの数値を分ける
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. splitBy
//   引数: numbers（readonly number[]）
//   引数: predicate（(n: number) => boolean）※ 先頭から順に、各要素を1回ずつ判定する
//   戻り値: [number[], number[]]
//     判定が true の要素の配列、false の要素の配列の順
//     どちらの配列も入力順。入力が空なら [[], []]
//   条件:
//     - function で宣言し、for か for-of の中で predicate を呼ぶ
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: splitBy([1, 2, 3], (n) => n > 1) → [[2, 3], [1]]
//
// 2. groupTotals
//   引数: test（(n: number) => boolean）※ 各配列の各要素を入力順に1回ずつ判定する
//   引数: ...groups（(readonly number[])[]）※ 集計する配列。個数は自由
//   戻り値: [number, number]
//     条件を満たす値の合計、残りの値の合計の順。配列を渡さなければ [0, 0]
//   条件: 各配列を splitBy で分ける
//   例: groupTotals((n) => n >= 0, [1, -2], [3, -4]) → [4, -6]
//
// 復習 問2、問4、問16、05章Q02問13、05章Q05問18

export function splitBy() {}
