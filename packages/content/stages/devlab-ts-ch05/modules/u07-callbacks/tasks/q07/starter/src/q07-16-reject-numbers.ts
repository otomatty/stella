// 問16 条件に合う数値を取り除く
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. rejectNumbers
//   引数: numbers（readonly number[]）
//   引数: predicate（(n: number) => boolean）※ 先頭から順に、各要素を1回ずつ判定する
//   戻り値: number[]
//     判定が true の要素を除き、残りを入力順に並べた新しい配列
//   条件:
//     - function で宣言し、for か for-of の中で predicate を呼ぶ
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: rejectNumbers([1, 2, 3], (n) => n === 2) → [1, 3]
//
// 2. rejectAndMap
//   引数: values（readonly number[]）
//   引数: reject（(n: number) => boolean）※ rejectNumbers に渡す判定
//   引数: transform（(n: number) => number）※ 残った要素だけを入力順に1回ずつ変換する
//   戻り値: number[]
//     変換した値を入力順に並べた配列。残った要素がなければ []
//   条件: rejectNumbers で取り除いてから変換する。入力は変更しない
//   例: rejectAndMap([-1, 0, 2], (n) => n < 0, (n) => n + 2) → [2, 4]
//
// 復習 問2、問6、問11、05章Q01問15、05章Q02問17

export function rejectNumbers() {}
