// 問11 値の有無と入力欄の状態を調べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. isMissing
//   引数: value（string | null | undefined）
//   戻り値: boolean
//     value が null か undefined → true
//     それ以外 → false
//   条件: === null と === undefined で調べる
//   例: isMissing("") → false
//
// 2. fieldStatus
//   引数: value（string | null | undefined）
//   戻り値: "未入力" | "空欄" | "記入済み"
//     isMissing が true → "未入力"
//     文字列の前後の空白を除くと空 → "空欄"
//     それ以外 → "記入済み"
//   条件: isMissing を使う
//   例: fieldStatus(" ") → "空欄"
//
// 復習 問4、問8、問10、03章Q01問7、03章Q02問17

export function isMissing() {}
