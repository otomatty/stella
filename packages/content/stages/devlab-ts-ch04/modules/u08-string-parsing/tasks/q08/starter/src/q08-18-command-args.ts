// 問18 コマンドの引数から数値の組を取り出す
// 関数を3つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. commandArgs
//   引数: text（string）
//   戻り値: string[]
//     最初の単語より後ろの単語を並べた配列。引数なしなら []
//   条件: split で空白の区切りを分ける。空白がいくつ続いてもよい
//   例: commandArgs("add  1   2") → ["1", "2"]
//   例: commandArgs("") → []
//
// 2. numericArgs
//   引数: line（string）
//   戻り値: number[] | null
//     引数がちょうど2つで両方とも有限の数に変換できる → 数値の配列
//     それ以外 → null
//   条件: commandArgs で引数を取り出す。命令の種類は問わない
//   例: numericArgs(" add   -2  0.5") → [-2, 0.5]
//
// 3. validPairs
//   引数: lines（readonly unknown[]）
//   戻り値: [number, number][]
//     読み取れた2数を組にして入力順に並べた配列。候補なしなら []
//   条件:
//     - typeof で文字列に絞り、文字列以外は変換せず飛ばす
//     - numericArgs で数値を読み取る。両方が 0 の組も残す
//   例: validPairs(["x 0 0", "x ?", "v 2 -1"]) → [[0, 0], [2, -1]]
//
// 復習 問2、問12、問15、04章Q03問1、04章Q05問3、04章Q06問20

export function commandArgs() {}
