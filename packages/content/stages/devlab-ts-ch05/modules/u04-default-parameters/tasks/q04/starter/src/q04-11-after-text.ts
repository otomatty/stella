// 問11 累計の待ち時間を表示する
// 関数を2つ、function で書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. afterText
//   引数: seconds（number）※ 秒数。省略すると 1
//   戻り値: string
//     秒数を入れた "1秒後" の形
//   条件: 省略時の値は seconds = 1 のように引数に書き、型注釈は付けない
//   例: afterText() → "1秒後"
//
// 2. schedule
//   引数: delays（readonly number[]）※ 0以上の秒数の配列
//   引数: prefix（string）※ 各行の先頭に付ける語。省略すると "開始"
//   戻り値: string[]
//     prefix と累計の表示を ": " でつないだ "開始: 3秒後" の形の一覧。delays が空なら []
//   条件:
//     - 入力順に秒数を足し、足すたびに累計を afterText に渡す
//     - 省略時の値は引数に書く
//   例: schedule([0, 1, 2]) → ["開始: 0秒後", "開始: 1秒後", "開始: 3秒後"]
//
// 復習 問4、問8、問10、05章Q02問18

export function afterText() {}
