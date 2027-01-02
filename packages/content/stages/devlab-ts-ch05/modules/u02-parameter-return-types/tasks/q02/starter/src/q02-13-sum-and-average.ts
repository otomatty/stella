// 問13 数値の合計と平均を記録する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. sumAndAverage
//   引数: numbers（readonly number[]）
//   戻り値: { sum: number; average: number }
//     sum → 数値の合計。空なら 0
//     average → 数値の平均。空なら 0
//   例: sumAndAverage([1, 2, 3]) → { sum: 6, average: 2 }
//
// 2. recordAverage
//   引数: lines（string[]）※ 記録済みの行
//   引数: values（readonly number[]）
//   戻り値: void
//     values が空 → "対象なし" を1行足す
//     values が空でない → "合計5、平均2.5" の形で1行足す
//   条件:
//     - 戻り値の型を void と明記する
//     - lines の配列そのものの末尾に加え、values は変えない
//     - sumAndAverage を使い、平均は小数第1位まで表示する
//   例:
//     const lines = ["先頭"];
//     recordAverage(lines, [2, 3]);
//     recordAverage(lines, []);
//     lines → ["先頭", "合計5、平均2.5", "対象なし"]
//
// 復習 問2、問5、問12、05章Q01問19

export function sumAndAverage() {}
