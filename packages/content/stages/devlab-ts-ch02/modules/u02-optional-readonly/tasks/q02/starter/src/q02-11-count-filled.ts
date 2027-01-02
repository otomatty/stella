// 問11 入力された項目を数え、提出できるか調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. countFilled
//   引数: form（{ a?: string; b?: string; c?: string }）
//   戻り値: number
//     a、b、c のうち、文字列が入っている項目の数。なければ0
//   条件: undefined と比較し、空の文字列も数える
//   例: countFilled({ a: "x", c: "z" }) → 2
//   例: countFilled({}) → 0
//
// 2. canSubmit
//   引数: form（{ a?: string; b?: string; c?: string }）
//   引数: allowed（boolean）※ 提出の許可があれば true
//   戻り値: boolean
//     許可があり、a が文字列で、指定が合計2項目以上 → true
//     それ以外 → false
//   条件:
//     - 空の文字列が入った a も指定された項目として扱う
//     - 指定された項目の数は countFilled で求める
//   例: canSubmit({ a: "", c: "x" }, true) → true
//   例: canSubmit({ b: "B", c: "C" }, true) → false
//
// 復習 問2、問7、問9、02章Q01問6

export function countFilled() {}
