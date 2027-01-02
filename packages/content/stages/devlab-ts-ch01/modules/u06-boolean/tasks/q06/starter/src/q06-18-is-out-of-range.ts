// 問18 数が範囲内か調べて測定値を確認する
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isOutOfRange
//   引数: value（number）※ 調べる値
//   引数: min（number）※ 範囲の下限
//   引数: max（number）※ 範囲の上限
//   戻り値: boolean
//     value が min より小さいか、max より大きい → true
//     それ以外 → false
//   補足: 判定式の結果は return の1行で返せる
//   例: isOutOfRange(11, 1, 10) → true
//   例: isOutOfRange(10, 1, 10) → false
//   （図は Web の問題ページにあります）
//
// 2. healthyReading
//   引数: a（number）※ 1回目の測定値
//   引数: b（number）※ 2回目の測定値
//   引数: min（number）※ 平均の下限
//   引数: max（number）※ 平均の上限
//   戻り値: boolean
//     下の条件をすべて満たす → true
//     それ以外 → false
//   条件:
//     - 4つの値がすべて有限で、min が max 以下
//     - 2回の平均が min 以上 max 以下で、2回の差の絶対値が5以下
//     - 平均が範囲内かどうかの判定に isOutOfRange を使う
//   例: healthyReading(5, 10, 7.5, 8) → true
//   例: healthyReading(4, 10, 7, 9) → false
//
// 復習 問1、問7、問8、01章Q04問12

export function isOutOfRange() {}
