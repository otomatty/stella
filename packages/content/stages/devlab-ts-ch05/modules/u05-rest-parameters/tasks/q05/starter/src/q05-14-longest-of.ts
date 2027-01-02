// 問14 いちばん長い語を選び、上限を超えたら短くする
// 関数を2つ、function で書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. longestOf
//   引数: ...words（string[]）※ 個数は自由
//   戻り値: string
//     引数がある → 最も長い文字列。同じ長さなら先に渡されたもの
//     引数が1つもない → ""
//   例: longestOf("a", "abc", "ab") → "abc"
//
// 2. longestPreview
//   引数: max（number）※ 残す文字数。0以上の整数。省略するか undefined を渡すと 5
//   引数: ...words（string[]）※ 個数は自由
//   戻り値: string
//     語が1つもない → ""
//     最長の語が max 文字を超える → 先頭の max 文字に "…" を付けた文字列
//     それ以外 → 最長の語をそのまま
//   条件:
//     - 省略時の値は max = 5 のように引数に書き、型注釈は付けない
//     - 各語の前後の空白を除いてから longestOf に渡す。同じ長さなら先の語を選ぶ
//   例: longestPreview(2, " a ", "bee", "cat") → "be…"
//   例: longestPreview(0, "x") → "…"
//
// 復習 問2、問3、問12、05章Q01問17、05章Q04問15

export function longestOf() {}
