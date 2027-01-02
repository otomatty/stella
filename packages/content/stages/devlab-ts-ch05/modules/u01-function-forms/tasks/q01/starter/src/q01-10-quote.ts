// 問10 語を引用符で囲んでカンマでつなぐ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. quote
//   引数: text（string）
//   戻り値: string
//     text の前後に二重引用符を1つずつ付けた文字列
//   条件: 関数式を const に代入する
//   例: quote("abc") → "\"abc\""
//
// 2. quotedWords
//   引数: words（readonly string[]）
//   戻り値: string
//     囲んだ語をカンマでつないだ文字列。語が残らなければ ""
//   条件:
//     - 関数式を const に代入する
//     - 各語の前後の空白を除き、空になった語は飛ばす
//     - 残った語を入力順に quote で囲む
//   例: quotedWords([" A ", "", "B"]) → "\"A\",\"B\""
//   例: quotedWords([]) → ""
//
// 復習 問3、問5、01章Q05問9、02章Q04問11

export const quote = function () {};
