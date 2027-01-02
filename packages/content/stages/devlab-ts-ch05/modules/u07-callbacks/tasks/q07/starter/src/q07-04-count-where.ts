// 問4 条件に合う文字列を数える
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// countWhere
//   引数: items（readonly string[]）
//   引数: predicate（(s: string) => boolean）※ 先頭から順に、各要素を1回ずつ判定する
//   戻り値: number
//     判定が true の要素の数。なければ 0
//   条件:
//     - function で宣言し、for か for-of の中で predicate を呼ぶ
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: countWhere(["a", "bb"], (s) => s.length > 1) → 1
//
// 復習 問2、問3、05章Q01問5

export function countWhere() {}
