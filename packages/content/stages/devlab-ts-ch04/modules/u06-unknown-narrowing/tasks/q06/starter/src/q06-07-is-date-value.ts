// 問7 日付の値を見分け、有効かどうかを調べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. isDateValue
//   引数: value（unknown）
//   戻り値: boolean
//     Date のインスタンス → true（無効な日時も含む）
//     それ以外 → false
//   条件: instanceof Date で確かめる
//   例: isDateValue(new Date(NaN)) → true
//   例: isDateValue({ getTime: () => 0 }) → false
//
// 2. dateKind
//   引数: value（unknown）
//   戻り値: "日付" | "無効" | "日付以外"
//     Date 以外 → "日付以外"
//     Date で getTime() が NaN → "無効"
//     有効な Date → "日付"
//   条件:
//     - instanceof Date で型を絞り、Number.isNaN で確認する
//     - 文字列を日付に変換しない
//   例: dateKind(new Date(0)) → "日付"
//   例: dateKind(new Date(NaN)) → "無効"
//
// 復習 問1、問4、04章Q05問11

export function isDateValue() {}
