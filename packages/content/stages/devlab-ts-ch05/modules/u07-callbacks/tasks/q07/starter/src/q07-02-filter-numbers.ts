// 問2 条件に合う数値だけを集める
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// filterNumbers
//   引数: numbers（readonly number[]）
//   引数: predicate（(n: number) => boolean）※ 先頭から順に、各要素を1回ずつ判定する
//   戻り値: number[]
//     判定が true の要素を入力順に並べた新しい配列
//   条件:
//     - function で宣言し、for か for-of の中で predicate を呼ぶ
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: filterNumbers([1, 2, 3, 4], (n) => n % 2 === 0) → [2, 4]

export function filterNumbers() {}
