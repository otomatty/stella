// 問20 空行を除き、複数行の命令を順に実行する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. nonEmptyLines
//   引数: text（string）
//   戻り値: string[]
//     前後の空白を除いた空でない行の配列。対象の行がなければ []
//   条件: split で改行ごとに分け、入力順を保つ
//   例: nonEmptyLines("a\n\n b \n") → ["a", "b"]
//
// 2. runLines
//   引数: text（string）
//   戻り値: { result: number; errors: string[] }
//     result → 0 から始め、"add 整数" は加え、"sub 整数" は引いた結果
//     errors → 不正な行を前後の空白を除いて入力順に並べた配列
//   条件:
//     - nonEmptyLines の結果を先頭から読む
//     - 命令名は大文字・小文字を区別せず、単語間の空白は1つ以上
//     - add と sub は引数を1つ取る。半角数字1桁以上で先頭に "-" を付けられる
//     - "end" 単独なら終了する。引数付きの "end 1" は不正
//     - 不正な行では計算結果を変えず、次の行へ進む
//   例: runLines(" ADD  4\n\nsub -2\nend\nadd 9") → { result: 6, errors: [] }
//   例: runLines("end 1\r\nADD 2\nEND") → { result: 2, errors: ["end 1"] }
//
// 復習 問16、問17、問18、問19、04章Q02問3、04章Q03問15、04章Q04問10、04章Q05問3

export function nonEmptyLines() {}
