// 問20 JSON の行から数値を集計し、読めない行を控える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. jsonNumber
//   引数: text（string）
//   戻り値: number | null
//     JSON として読めて数値になる → その数値
//     JSON として読めない、または数値以外になる → null
//   条件: JSON.parse の結果を unknown で受け取り、typeof で数値か確かめる
//   例: jsonNumber("42") → 42
//   例: jsonNumber('"42"') → null
//
// 2. readMetrics
//   引数: texts（readonly string[]）
//   戻り値: { sum: number; invalid: number[] }
//     sum → 読み取れた有限の数の合計。対象がなければ 0
//     invalid → 読み取れない行の元の位置（0始まり）を入力順に並べた配列。なければ []
//   条件:
//     - JSON が有限の数なら jsonNumber の結果を足す
//     - null や配列以外のオブジェクトなら、有限の数の value だけを足す
//     - 数値に見える文字列、無限大、構文エラーなどは失敗とし、次の行に進む
//     - JSON.parse の結果を unknown で受け取る
//   例: readMetrics(["0", "{", '{"value":3}', "-2", "null"]) → { sum: 1, invalid: [1, 4] }
//
// 復習 問10、問14、問18、04章Q01問5、04章Q03問11、04章Q04問10、04章Q05問20

export function jsonNumber() {}
