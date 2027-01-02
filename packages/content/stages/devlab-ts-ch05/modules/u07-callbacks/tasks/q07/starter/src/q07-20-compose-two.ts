// 問20 二つの変換を順にかける
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. composeTwo
//   引数: f（(n: number) => number）※ 最初に1回呼び、x を渡す
//   引数: g（(n: number) => number）※ 次に1回呼び、f の結果を渡す
//   引数: x（number）
//   戻り値: number
//     g が返した値
//   例: composeTwo((n) => n + 1, (n) => n * 10, 2) → 30
//
// 2. transformBatches
//   引数: { first, second, min }（{ first: (n: number) => number; second: (n: number) => number; min?: number }）※ min は省略すると 0
//   引数: ...batches（(readonly number[])[]）※ 変換する配列。個数は自由
//   戻り値: number[]
//     変換後の値が min 以上のものを処理順に並べた配列。該当なしなら []
//   条件:
//     - 引数の位置で分割代入し、省略時の値もそこに書く
//     - 配列の順、次に要素の順で処理し、元の配列は変えない
//     - 各要素に composeTwo で first、second を1回ずつ続けて適用する
//   例:
//     const options = { first: (n: number) => n + 1, second: (n: number) => n * 2 };
//     transformBatches(options, [-2, -1], [2]) → [0, 6]
//
// 復習 問12、問17、問19、05章Q03問19、05章Q04問7、05章Q05問18、05章Q06問12

export function composeTwo() {}
