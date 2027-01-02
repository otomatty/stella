// 問14 数値の平均と、範囲内の得点だけの平均を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. averageOf
//   引数: numbers（readonly number[]）
//   戻り値: number
//     空の配列 → 0
//     それ以外 → 合計を要素の数で割った値
//   補足: 合計には for-of が使える
//   例: averageOf([2, 4, 9]) → 5
//   例: averageOf([]) → 0
//
// 2. validMean
//   引数: scores（readonly number[]）
//   戻り値: number
//     得点が残る → 平均を小数第1位まで四捨五入した値
//     得点が残らない → 0
//   条件:
//     - 有限で0以上100以下の得点だけを使う（NaN や Infinity は除く）
//     - 残った得点の平均は averageOf で求める
//   例: validMean([0, 100, -1, 1, 105]) → 33.7
//   例: validMean([NaN, Infinity, -1]) → 0
//   （図は Web の問題ページにあります）
//
// 復習 問1、問7、問8、01章Q04問1、01章Q06問18

export function averageOf() {}
