// 問11 一回分か二回分の点数から平均を出す
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. averageOf2
//   引数: a（number）
//   引数: b?（number）
//   戻り値: number
//     b を渡した → a と b の平均
//     b を省略した → a
//   条件: 省略は ?? か === undefined で調べ、b が 0 のときも平均に含める
//   例: averageOf2(4) → 4
//
// 2. scoreLine
//   引数: a（number）
//   引数: b?（number）
//   戻り値: string
//     b を省略した → "1回：80.0点" の形
//     b を渡した（0 も含む） → "2回：40.0点" の形
//   条件: averageOf2 の結果を小数第1位まで表示する
//   例: scoreLine(80) → "1回：80.0点"
//   例: scoreLine(80, 0) → "2回：40.0点"
//
// 復習 問2、問5、問10、05章Q01問19、05章Q02問13

export function averageOf2() {}
