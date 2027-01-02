// 問15 配列から数値だけを取り出して3倍する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. triple
//   引数: n（number）
//   戻り値: number
//     n の3倍
//   条件: アロー関数で書く
//   補足: 中身が1つの式なら { } と return は省略できる
//   例: triple(4) → 12
//
// 2. tripleAll
//   引数: values（readonly (number | null)[]）
//   戻り値: number[]
//     数値を3倍し、入力順に並べた新しい配列。数値がなければ []
//   条件:
//     - アロー関数を const に代入する
//     - null を除き、0を含む数値には triple を使う
//     - 元の配列を変えない
//   例: tripleAll(Object.freeze([2, null, -1, 0])) → [6, -3, 0]
//   例: tripleAll([null, null]) → []
//
// 復習 問10、問12、問13、02章Q04問5、03章Q01問4

export const triple = () => {};
