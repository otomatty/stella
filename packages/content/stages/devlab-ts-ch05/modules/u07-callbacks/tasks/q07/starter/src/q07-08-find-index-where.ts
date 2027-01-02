// 問8 条件に合う最初の要素の番号を探す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// findIndexWhere
//   引数: items（readonly string[]）
//   引数: predicate（(s: string) => boolean）※ 先頭から順に、各要素を1回ずつ判定する
//   戻り値: number
//     判定が true の最初の要素の番号。先頭は 0、該当なしは -1
//   条件:
//     - function で宣言し、for か for-of の中で predicate を呼ぶ
//     - 最初に true が出たところで呼ぶのをやめる
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: findIndexWhere(["a", "bb"], (s) => s.length === 2) → 1
//
// 復習 問3、問5、05章Q02問9

export function findIndexWhere() {}
