// 問17 各行の最初の単語を取り出す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. firstWord
//   引数: text（string）
//   戻り値: string
//     半角スペースがある → 最初の半角スペースより前の文字列
//     半角スペースがない → text をそのまま
//   条件: アロー関数で書く
//   補足: 中身が1つの式なら { } と return は省略できる
//   例: firstWord("hello world") → "hello"
//
// 2. heads
//   引数: lines（readonly string[]）※ 行の配列
//   戻り値: string[]
//     各行の先頭語を小文字にし、最初に出た順に並べた配列
//     残る単語がなければ []
//   条件:
//     - アロー関数を const に代入する
//     - 各行の前後の空白を除いてから firstWord を使う
//     - 空欄と、小文字にした後の重複は除く
//   例: heads([" Ada may ", "ada light", " X ", ""]) → ["ada", "x"]
//   例: heads([]) → []
//
// 復習 問5、問10、問14、01章Q05問9、02章Q05問14

export const firstWord = () => {};
