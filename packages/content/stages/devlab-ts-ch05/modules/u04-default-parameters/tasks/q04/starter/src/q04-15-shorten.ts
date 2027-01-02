// 問15 長い文字列を短く切って「…」を付ける
// 関数を2つ、function で書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. shorten
//   引数: text（string）
//   引数: max（number）※ 残す文字数。省略すると 5
//   戻り値: string
//     max 文字を超える → 先頭の max 文字の後に "…" を付けた文字列
//     それ以外 → text をそのまま
//   条件: 省略時の値は max = 5 のように引数に書き、型注釈は付けない
//   例: shorten("TypeScript") → "TypeS…"
//
// 2. preview
//   引数: words（readonly string[]）
//   引数: max（number）※ 1語に残す文字数。省略すると 5
//   引数: separator（string）※ 区切り。省略すると " / "
//   戻り値: string
//     各語を shorten で短くし、separator でつないだ文字列
//   条件: 各語の前後の空白を除き、空になった語は飛ばす。省略時の値は引数に書く
//   例: preview([" hello! ", " ", "x"]) → "hello… / x"
//
// 復習 問7、問8、問13、05章Q01問17、05章Q03問6

export function shorten() {}
