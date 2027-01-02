// 問17 長い方の名前を選び、表示の幅に収める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. pickLonger
//   引数: a（string）
//   引数: b（string）
//   戻り値: string
//     a が長いか同じ長さ → a
//     b が長い → b
//   条件: if-else か三項演算子で場合を分ける
//   例: pickLonger("ab", "cd") → "ab"
//
// 2. preferredLabel
//   引数: a（string | null）※ 1つ目の名前。未設定なら null
//   引数: b（string | null）※ 2つ目の名前。未設定なら null
//   引数: width（number）※ 省略せずに表示できる文字数。1以上の整数
//   戻り値: string
//     選んだ名前が空 → "なし"
//     選んだ名前が width より長い → 先頭 width 文字に "…" を付けた文字列
//     それ以外（width と同じ長さも含む） → 選んだ名前をそのまま返す
//   条件:
//     - 未設定は空文字として扱う
//     - 前後の空白を取った2つの名前を pickLonger に渡す
//   例: preferredLabel(" a ", "beta", 2) → "be…"
//   例: preferredLabel("ab", "cd", 2) → "ab"
//
// 復習 問2、問10、問11、01章Q05問9、03章Q03問19

export function pickLonger() {}
