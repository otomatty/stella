// 問18 検索条件付きの URL を組み立てる
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. buildUrl
//   引数: path（string）
//   引数: query?（string）※ ? の後に続ける文字列
//   戻り値: string
//     query を渡した → "/path?query" の形。空文字でも ? を付ける
//     query を省略した → path をそのまま
//   条件: 省略は ?? か === undefined で調べる
//   例: buildUrl("/search", "q=ts") → "/search?q=ts"
//
// 2. searchPath
//   引数: path（string）
//   引数: word?（string）※ 検索する語
//   引数: page?（number）※ ページ番号
//   戻り値: string
//     検索条件がある → "/p?q=A%20B&page=0" の形
//     検索条件がない → path をそのまま。? は付けない
//   条件:
//     - word の前後の空白を除く。省略時と空になったときは q= を付けない
//     - 残った語を encodeURIComponent で変換し、q= に続ける
//     - page を渡したら、0 も含めて page= に続ける
//     - q=、page= の順に、あるものだけを & でつないで buildUrl に渡す
//   例: searchPath("/p", " A B ", 0) → "/p?q=A%20B&page=0"
//
// 復習 問9、問12、問17、01章Q05問9、04章Q08問11

export function buildUrl() {}
