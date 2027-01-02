// 問題
// 数値の配列を扱い、加点後の得点を集計する。
// 関数を5つ書く。すべて export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. sum
//   引数: numbers（readonly number[]）
//   戻り値: number
//     すべての要素の合計。空の配列なら0
//   条件: 元の配列を変えない
//   補足: for-of が使える
//   例: sum([1, 2, 3, 4]) → 10
//   例: sum([]) → 0
//
// 2. max
//   引数: numbers（readonly number[]）
//   戻り値: number
//     空の配列 → Error を投げる（メッセージは自由）
//     それ以外 → 最大値（負の数だけでも同じ）
//   条件: 元の配列を変えない
//   補足: Math.max(...numbers) が使える
//   例: max([3, 9, 2]) → 9
//   例: max([-3, -1, -2]) → -1
//
// 3. doubleAll
//   引数: numbers（readonly number[]）
//   戻り値: number[]
//     各要素を2倍にして元の順に並べた新しい配列
//   条件: 元の配列を変えない
//   補足: map が使える
//   例: doubleAll([1, 2, 3]) → [2, 4, 6]
//
// 4. positives
//   引数: numbers（readonly number[]）
//   戻り値: number[]
//     0より大きい要素を元の順に並べた新しい配列
//     0より大きい要素がなければ []
//   条件: 元の配列を変えない
//   補足: filter が使える
//   例: positives([3, -1, 0, 5]) → [3, 5]
//   例: positives([-1, 0]) → []
//
// 5. bonusStats
//   引数: rows（readonly { score: number; bonus?: number }[]）※ bonus は加点
//   戻り値: { count: number; best: number; mean: number }
//     count → 集計する得点の件数
//     best → 2倍にした得点の中の最大値
//     mean → 2倍にした得点の平均を整数に四捨五入した値
//     集計する得点がなければ3つとも0（空の配列も含む）
//   条件:
//     - 各得点に加点を足す。bonus が undefined なら加点は0
//     - 加点後の値から positives で0より大きい値を選び、doubleAll で2倍にする
//     - 同じ得点が何度出てもそれぞれ集計する
//     - 集計する得点があれば、最大値は max で、平均に使う合計は sum で求める
//     - 元の配列や各行のオブジェクトを変えない
//   例:
//     rows: [{ score: -1, bonus: 3 }, { score: 4 }, { score: 3, bonus: -3 }, { score: 4 }]
//     結果: { count: 3, best: 8, mean: 7 }
//   例: bonusStats([{ score: -1 }, { score: 0 }]) → { count: 0, best: 0, mean: 0 }
//   （図は Web の問題ページにあります）
//
// 復習 問12、問14、問16、01章Q04問1、02章Q01問16、02章Q02問12

export function sum() {}

export function max() {}

export function doubleAll() {}

export function positives() {}
