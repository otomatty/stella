// 問19 各語の先頭に同じ文字列を付ける
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. withPrefix
//   引数: prefix（string）※ 先頭に付ける文字列
//   引数: ...items（string[]）※ 個数は自由
//   戻り値: string[]
//     各項目の先頭に prefix を付け、渡された順に並べた配列
//     項目が1つもない → []
//   例: withPrefix("#", "a", "b") → ["#a", "#b"]
//
// 2. writeLabels
//   引数: prefix（string）※ 先頭に付ける文字列
//   引数: max（number）※ 残す語の上限。0以上の整数
//   引数: ...words（string[]）※ 個数は自由
//   戻り値: string
//     残った語がある → prefix を付けた語を改行でつないだ文字列
//     残った語がない（max が 0 か単語が0個の場合も含む） → ""
//   条件:
//     - 語の前後の空白を除き、空になった語を飛ばす
//     - 残った語のうち先頭から max 件に withPrefix で prefix を付ける
//   例: writeLabels("# ", 2, "", " a ", "b", "c") → "# a\n# b"
//
// 復習 問10、問14、問15、05章Q01問17、05章Q03問6、05章Q04問8

export function withPrefix() {}
