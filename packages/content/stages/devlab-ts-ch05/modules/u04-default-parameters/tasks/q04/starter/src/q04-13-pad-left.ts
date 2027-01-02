// 問13 文字を左に足して幅をそろえる
// 関数を2つ、function で書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. padLeft
//   引数: text（string）
//   引数: width（number）※ そろえる幅。省略すると 5
//   引数: fill（string）※ 左を埋める文字列。省略すると " "
//   戻り値: string
//     width 文字になるまで、text の左側を fill で埋めた文字列
//   条件: 省略時の値は width = 5 のように引数に書き、型注釈は付けない
//   例: padLeft("ab") → "   ab"
//   例: padLeft("7", 3, "0") → "007"
//
// 2. align
//   引数: words（readonly string[]）
//   引数: width（number）※ そろえる幅。省略すると 4
//   引数: fill（string）※ 左を埋める文字列。省略すると "."
//   戻り値: string[]
//     幅をそろえた語を入力順に並べた配列
//   条件:
//     - 語の前後の空白を除き、空になった語は飛ばす
//     - padLeft で幅をそろえる。長い語は切らない
//     - width に 0 を渡したら埋めない
//     - 省略時の値は引数に書く
//   例: align([" A ", "", "abcde"]) → ["...A", "abcde"]
//
// 復習 問5、問6、問8、05章Q01問17、05章Q03問7

export function padLeft() {}
