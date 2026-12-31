// 問10 文字列を数値に変換する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. parseOrNull
//   引数: text（string）
//   戻り値: number | null
//     変換結果が NaN → null
//     それ以外 → 変換した数値
//   条件: Number で変換する
//   例: parseOrNull("abc") → null
//
// 2. parseField
//   引数: text（string | undefined）
//   戻り値: number | null | undefined
//     text が undefined → undefined
//     text が空か空白だけ → null
//     有限の数に変換できない（"x" や "Infinity"） → null
//     それ以外 → 変換した数値
//   条件: parseOrNull を使う
//   例: parseField(" 0 ") → 0
//
// 復習 問3、問8、01章Q04問12、03章Q01問6

export function parseOrNull() {}
