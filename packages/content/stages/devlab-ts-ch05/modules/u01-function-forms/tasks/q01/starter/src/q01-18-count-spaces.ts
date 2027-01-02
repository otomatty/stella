// 問18 半角スペースが多すぎる行を探す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. countSpaces
//   引数: text（string）
//   戻り値: number
//     半角スペースの個数。なければ 0
//   条件: アロー関数で書く
//   補足: 中身が1つの式なら { } と return は省略できる
//   例: countSpaces("a b c") → 2
//
// 2. wideGaps
//   引数: lines（readonly string[]）※ 行の配列
//   引数: limit（number）※ 許す半角スペースの個数の上限
//   戻り値: number[]
//     上限を超えた行の番号を入力順に並べた配列（1始まり）
//     該当する行がなければ []
//   条件:
//     - アロー関数を const に代入する
//     - 各行の先頭と末尾の空白を除き、残りを countSpaces で数える
//   例: wideGaps([" A B  ", "a  b", "", "a b c"], 1) → [2, 4]
//   例: wideGaps([" a "], 0) → []
//
// 復習 問10、問14、問17、01章Q05問9、04章Q03問11

export const countSpaces = () => {};
