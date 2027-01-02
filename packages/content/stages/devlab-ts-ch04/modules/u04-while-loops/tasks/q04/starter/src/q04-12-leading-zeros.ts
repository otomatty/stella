// 問12 IDの先頭に続くゼロを数えて取り除く
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. leadingZeros
//   引数: text（string）
//   戻り値: number
//     先頭に続く "0" の個数。先頭が "0" でなければ 0
//   条件: function で宣言し、while で繰り返す
//   例: leadingZeros("000120") → 3
//   例: leadingZeros("000") → 3
//
// 2. normalizeIds
//   引数: ids（readonly string[]）※ 数字だけでできた ID と、区切りの空文字
//   戻り値: string[]
//     先頭の "0" を除いた ID を入力順に並べた配列
//     すべて "0" の ID は "0" にする。処理する ID がなければ []
//   条件:
//     - 取り除く個数は leadingZeros で求める
//     - 空文字に出会った時点で処理を終える
//   例: normalizeIds(["0012", "000", "30", "", "040"]) → ["12", "0", "30"]
//
// 復習 問1、問6、問11、04章Q03問11

export function leadingZeros() {}
