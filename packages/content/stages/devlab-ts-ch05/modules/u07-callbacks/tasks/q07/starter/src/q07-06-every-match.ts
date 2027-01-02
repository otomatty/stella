// 問6 すべての数値が条件に合うか調べる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// everyMatch
//   引数: numbers（readonly number[]）
//   引数: predicate（(n: number) => boolean）※ 先頭から順に、各要素を1回ずつ判定する
//   戻り値: boolean
//     判定が false の要素がある → false
//     それ以外（空の配列も含む） → true
//   条件:
//     - function で宣言し、for か for-of の中で predicate を呼ぶ
//     - 最初に false が出たところで呼ぶのをやめる
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: everyMatch([2, 4], (n) => n % 2 === 0) → true
//
// 復習 問4、問5、05章Q05問8

export function everyMatch() {}
