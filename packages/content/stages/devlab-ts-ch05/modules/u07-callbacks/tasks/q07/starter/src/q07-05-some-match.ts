// 問5 条件に合う数値が一つでもあるか調べる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// someMatch
//   引数: numbers（readonly number[]）
//   引数: predicate（(n: number) => boolean）※ 先頭から順に、各要素を1回ずつ判定する
//   戻り値: boolean
//     判定が true の要素がある → true
//     それ以外 → false
//   条件:
//     - function で宣言し、for か for-of の中で predicate を呼ぶ
//     - 最初に true が出たところで呼ぶのをやめる
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: someMatch([1, 3], (n) => n > 2) → true
//
// 復習 問2、問4、05章Q05問9

export function someMatch() {}
