// 問11 文字列を取り出し、重複のないラベルにまとめる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. onlyStrings
//   引数: values（readonly unknown[]）
//   戻り値: string[]
//     文字列だけを入力順に並べた配列
//   条件: 戻り値の型が value is string の関数を filter に渡す
//   補足: filter に型ガード関数を渡すと、結果の型も絞り込まれる
//   例: onlyStrings(["a", 1, "b"]) → ["a", "b"]
//
// 2. uniqueLabels
//   引数: ...values（unknown[]）※ ラベルの候補。個数は自由
//   戻り値: string[]
//     整えたラベルを最初に出た順に並べた配列。残る値がなければ []
//   条件:
//     - onlyStrings の結果から、各文字列の前後の空白を除く
//     - 空になった文字列と、2回目以降の同じ値は入れない
//   例: uniqueLabels(0, " a ", null, "a", false, "b") → ["a", "b"]
//
// 復習 問1、問4、問10、05章Q01問17、05章Q05問20、05章Q07問11

export function onlyStrings() {}
