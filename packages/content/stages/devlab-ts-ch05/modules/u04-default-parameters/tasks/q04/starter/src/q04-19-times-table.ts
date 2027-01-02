// 問19 掛け算の結果を行ごとに並べる
// 関数を2つ、function で書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. timesTable
//   引数: n（number）
//   引数: upTo（number）※ 最後に掛ける数。省略すると 9
//   戻り値: number[]
//     n × 1 から n × upTo までを順に並べた配列。upTo が 0 なら []
//   条件: 省略時の値は upTo = 9 のように引数に書き、型注釈は付けない
//   例: timesTable(2, 3) → [2, 4, 6]
//
// 2. multiples
//   引数: rows（readonly number[]）※ 各行の掛け算に使う数
//   引数: upTo（number）※ 最後に掛ける数。0以上の整数。省略すると 9
//   引数: min（number）※ 残す値の下限。省略すると 1
//   戻り値: number[][]
//     rows の各要素につき1行。掛け算の結果から min 未満を除いた配列
//   条件:
//     - 各値を timesTable に渡す。upTo と min は 0 も指定できる
//     - 行は入力順に並べ、空になっても残す
//     - 省略時の値は引数に書く
//   例: multiples([2, 0, 3], 3, 4) → [[4, 6], [], [6, 9]]
//
// 復習 問8、問10、問16、05章Q01問15、05章Q02問13

export function timesTable() {}
