// 問20 区切り付きの文字列から重複のない一覧を作る
// 関数を2つ、function で書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. splitBy
//   引数: text（string）
//   引数: separator（string）※ 区切り。省略すると ","
//   戻り値: string[]
//     text を separator で分けた配列
//   条件: 省略時の値は separator = "," のように引数に書き、型注釈は付けない
//   例: splitBy("a,b,c") → ["a", "b", "c"]
//
// 2. cleanList
//   引数: text（string）
//   引数: input（string）※ 分けるときの区切り。省略すると ","
//   引数: output（string）※ つなぐときの区切り。省略すると " / "
//   引数: max（number）※ 残す件数の上限。0以上の整数。省略すると 5
//   戻り値: string
//     整えた一覧の最初の max 件を output でつないだ文字列。max が 0 なら ""
//   条件:
//     - splitBy で分けて、各要素の前後の空白を除く
//     - 空欄と2回目以降に出た同じ要素を除く。大文字と小文字は区別する
//     - input が空文字なら1文字ずつ分ける。output が空文字なら区切りなしでつなぐ
//     - 省略時の値は引数に書く
//   例: cleanList(" a, ,a,b ,c") → "a / b / c"
//   例: cleanList("abc", "", ":") → "a:b:c"
//
// 復習 問15、問18、問19、05章Q01問17、05章Q02問9、05章Q03問6

export function splitBy() {}
