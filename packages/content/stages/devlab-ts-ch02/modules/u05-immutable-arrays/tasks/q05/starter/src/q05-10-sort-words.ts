// 問10 文字列を辞書順に並べ、名前を整えた一覧も作る
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. sortWords
//   引数: words（readonly string[]）
//   戻り値: string[]
//     文字列を辞書順に並べた新しい配列
//   条件:
//     - [...配列] でコピーしてから sort で並べ替える
//     - 元の配列を変えない
//   例: sortWords(["b", "c", "a"]) → ["a", "b", "c"]
//
// 2. sortedNames
//   引数: names（readonly string[]）
//   戻り値: string[]
//     整えた名前を辞書順に並べた新しい配列。残る名前がなければ []
//   条件:
//     - 名前の前後の空白を除き、小文字にそろえる
//     - 空の文字列は除き、重複は残す
//     - sortWords で並べる
//     - 元の配列を変えない
//   例: sortedNames([" Bee ", "a", " ", "A"]) → ["a", "a", "bee"]
//   例: sortedNames([" "]) → []
//
// 復習 問6、問9、01章Q05問9、02章Q04問15

export function sortWords() {}
