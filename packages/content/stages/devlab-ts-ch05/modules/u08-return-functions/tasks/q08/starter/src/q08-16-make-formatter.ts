// 問16 数に単位を付けて表示する関数を作る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. makeFormatter
//   引数: unit（string）※ 数の後ろに付ける単位
//   戻り値: (n: number) => string
//     n の直後に unit を付け、"3kg" のような文字列を返す関数
//   例: makeFormatter("kg")(3) → "3kg"
//
// 2. runningLabel
//   引数: unit（string）※ 合計に付ける単位
//   引数: start?（number）※ 最初の合計。省略すると 0
//   戻り値: (delta: number) => string
//     今の合計に delta を足し、足した後の合計を単位付きで返す関数
//   条件:
//     - 合計は前回の値を覚え、作った関数ごとに分ける
//     - 表示には makeFormatter を使う
//   例:
//     const a = runningLabel("kg", 4);
//     const b = runningLabel("個");
//     [a(2), b(0), a(-5), b(3)] → ["6kg", "0個", "1kg", "3個"]
//
// 復習 問7、問8、問15、05章Q01問12、05章Q02問1、05章Q03問7

export function makeFormatter() {}
