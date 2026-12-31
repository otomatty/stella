// 問8 番号をローマ数字に変え、題名とつないで見出しを作る
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. romanDigit
//   引数: n（number）※ 番号
//   戻り値: string
//     1 → "I"
//     2 → "II"
//     3 → "III"
//     4 → "IV"
//     5 → "V"
//     それ以外 → ""
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//     - どの case にも当てはまらない値は default で扱う
//   例: romanDigit(4) → "IV"
//
// 2. sectionHeading
//   引数: n（number）※ 番号
//   引数: title（string）※ 題名
//   戻り値: string
//     対応するローマ数字がないか、題名が空 → "未設定"
//     それ以外 → ローマ数字と題名を ". " でつないだ文字列
//   条件:
//     - 番号は romanDigit で変換する
//     - 題名の前後の空白を除く
//   例: sectionHeading(4, " 検査 ") → "IV. 検査"
//
// 復習 問1、問4、04章Q01問5

export function romanDigit() {}
