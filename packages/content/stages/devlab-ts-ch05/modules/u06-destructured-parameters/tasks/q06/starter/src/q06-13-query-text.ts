// 問13 検索キーワードと件数をクエリの形にする
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. queryText
//   引数: { q, limit }（{ q: string; limit?: number }）※ q はキーワード。limit は省略すると 10
//   戻り値: string
//     q と limit を入れた "q=ts&limit=10" の形
//   条件: 引数の位置で分割代入し、省略時の値もそこに書く
//   例: queryText({ q: "ts" }) → "q=ts&limit=10"
//
// 2. queryPage
//   引数: { q, page, limit }（{ q: string; page?: number; limit?: number }）※ page は省略すると 1、limit は省略すると 10
//   戻り値: string
//     queryText の結果に offset を足した "q=a%20b&limit=5&offset=5" の形
//   条件:
//     - 引数の位置で分割代入し、省略時の値もそこに書く
//     - q の前後の空白を除き、encodeURIComponent で変換して queryText に渡す
//     - offset は (page − 1) × limit で求める
//   例: queryPage({ q: " a b ", page: 2, limit: 5 }) → "q=a%20b&limit=5&offset=5"
//   例: queryPage({ q: "A&B" }) → "q=A%26B&limit=10&offset=0"
//
// 復習 問5、問11、問12、05章Q03問18、05章Q04問10

export function queryText() {}
