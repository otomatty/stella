// 問13 文字列の前後に同じ印を付ける
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. surround
//   引数: text（string）※ 本文
//   引数: mark（string）※ 前後に付ける印
//   戻り値: string
//     mark、text、mark の順につないだ文字列
//   条件:
//     - 本文が空でも mark は前後に付ける
//     - mark は空の文字列でも、2文字以上でもそのまま使う
//     - 文字列の組み立てにはテンプレートリテラルを使う
//   例: surround("注意", "**") → "**注意**"
//   例: surround("", "*") → "**"
//
// 2. shortTag
//   引数: text（string）※ 本文
//   引数: mark（string）※ 前後に付ける印
//   戻り値: string
//     本文が空 → ""
//     本文が1〜5文字 → 本文を mark で囲んだ文字列
//     本文が6文字以上 → 先頭5文字と "…" を mark で囲んだ文字列
//   条件:
//     - 本文の前後の空白は、文字数を数える前に除く
//     - mark で囲むときは surround を使う
//   例: shortTag(" hello! ", "#") → "#hello…#"
//   例: shortTag(" hello ", "#") → "#hello#"
//   例: shortTag("   ", "#") → ""
//
// 復習 問3、問9、問12、01章Q02問13

export function surround() {}
