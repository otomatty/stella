// 問7 単語ごとに、出てきた回数を数える
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// countWords
//   引数: words（readonly string[]）
//   戻り値: { [word: string]: number }
//     単語をキー、出てきた回数を値にした表。空の配列なら {}
//   条件:
//     - 空の文字列も1つの単語として数える
//     - 回数の表に登録した項目だけを使う
//     - toString・constructor・__proto__ もほかの単語と同じように数える
//     - 元の words は変えない
//   補足:
//     - 登録を確認したあと、undefined は ?? で補える
//     - キーと値のペアから表を作るには Object.fromEntries が使える
//     - 各単語の回数を0にした表を用意してから数えることもできる
//   例: countWords(["a", "b", "a"]) → { a: 2, b: 1 }
//   例: countWords(["", "a", ""]) → { "": 2, a: 1 }
//   （図は Web の問題ページにあります）
//
// 復習 問5、問6、02章Q04問1

export function countWords() {}
