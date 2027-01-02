// 問15 単語を文字数ごとに分け、件数も数える
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. groupByLength
//   引数: words（readonly string[]）
//   戻り値: { [length: string]: string[] }
//     文字数を文字列にしたキーごとに、単語を入力順に並べた表
//   補足: キーがない場合の値は ?? で補える
//   例: groupByLength(["a", "bb", "c"]) → { "1": ["a", "c"], "2": ["bb"] }
//
// 2. lengthTotals
//   引数: words（readonly string[]）
//   戻り値: { [length: string]: number }
//     文字数を文字列にしたキーごとに、単語の件数を入れた表
//     数える単語がなければ {}
//   条件:
//     - 各単語の前後の空白を除き、空になった単語は数えない
//     - 残った単語を groupByLength でまとめ、その件数を数える
//   例: lengthTotals([" a ", "bb", " ", "A"]) → { "1": 2, "2": 1 }
//   例: lengthTotals([""]) → {}
//   （図は Web の問題ページにあります）
//
// 復習 問6、問7、問14、01章Q05問9、02章Q04問6

export function groupByLength() {}
