// 問13 先頭のゼロを取り除いて番号を比べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. trimZeros
//   引数: text（string）
//   戻り値: string
//     文字がすべて "0" → "0"
//     それ以外 → 先頭に続く "0" を除いた文字列
//   条件: function で宣言し、while で繰り返す
//   例: trimZeros("00120") → "120"
//   例: trimZeros("000") → "0"
//
// 2. matchesCode
//   引数: a（string）
//   引数: b（string）
//   戻り値: boolean
//     両方とも数字だけで、先頭の "0" を除いた結果が同じ → true
//     それ以外 → false
//   条件:
//     - 前後の空白を除いてから数字だけか調べる。空文字は数字として扱わない
//     - 先頭の "0" は trimZeros で取り除く
//     - 長い番号も文字列のまま比べる
//   例: matchesCode(" 0012 ", "12") → true
//   例: matchesCode("", "") → false
//
// 復習 問1、問11、問12、01章Q05問9、03章Q01問18

export function trimZeros() {}
