// 問20 項目ごとの金額を更新して総額を記録する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. sumValues
//   引数: values（{ [key: string]: number }）※ 項目ごとの値
//   戻り値: number
//     オブジェクトの値の合計。項目がなければ 0
//   例: sumValues({ a: 1, b: 2 }) → 3
//   例: sumValues({}) → 0
//
// 2. updateTotals
//   引数: totals（{ [key: string]: number }）※ 元の金額表
//   引数: entries（readonly [string, number][]）※ [キー, 金額] の並び。キーは英小文字
//   引数: log（string[]）※ 記録済みの行
//   戻り値: number
//     更新後の表の総額
//   条件:
//     - 有限で正の金額だけを、totals そのものの同じキーに足す
//     - キーが表になければ、元の金額を 0 として追加する
//     - 0以下や有限でない金額は "除外: b" の形で、キーを入れて入力順に記録する
//     - 処理後に sumValues で総額を求め、"合計: 11" の形で記録する
//     - 記録は log の配列そのものの末尾に足す。entries が空でも総額は記録する
//   例:
//     const totals = { a: 3 };
//     const log = ["前"];
//     updateTotals(totals, [["b", 0], ["a", 5], ["b", 2], ["c", NaN], ["a", 1]], log) → 11
//     totals → { a: 9, b: 2 }
//     log → ["前", "除外: b", "除外: c", "合計: 11"]
//
// 復習 問5、問7、問18、02章Q08問14、04章Q06問10、05章Q01問16

export function sumValues() {}
