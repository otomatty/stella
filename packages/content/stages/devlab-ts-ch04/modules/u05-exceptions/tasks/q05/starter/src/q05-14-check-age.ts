// 問14 年齢を読み取り、読み取りの失敗と範囲外を区別する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. checkAge
//   引数: age（number）
//   戻り値: void
//     0 から 150 までの数値 → 何も返さない
//     それ以外（NaN や無限大も含む） → RangeError を投げる（メッセージは自由）
//   補足: throw new RangeError("…") で投げる
//   例: checkAge(200) → RangeError を投げる
//
// 2. readAge
//   引数: text（string）
//   戻り値: number
//     前後の空白を除くと空、または整数に変換できない → TypeError を投げる（メッセージは自由）
//     整数に変換でき、範囲外 → checkAge が投げた RangeError がそのまま伝わる
//     整数に変換でき、範囲内 → 変換した数値
//   条件:
//     - 前後の空白を除き、Number で数値に変換する
//     - 範囲は checkAge で確かめる
//   例: readAge(" 0 ") → 0
//   例: readAge("12.5") → TypeError を投げる
//
// 復習 問1、問3、問13、03章Q05問8、04章Q01問5

export function checkAge() {}
