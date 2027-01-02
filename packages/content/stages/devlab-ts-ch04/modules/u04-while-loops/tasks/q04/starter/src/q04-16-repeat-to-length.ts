// 問16 文字列を繰り返してラベルの長さをそろえる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. repeatToLength
//   引数: text（string）※ 繰り返す文字列
//   引数: length（number）※ 仕上がりの文字数。0以上の整数
//   戻り値: string
//     text が空、または length が 0 → ""
//     それ以外 → text をつなげ、長くなった分を切った length 文字の文字列
//   条件: function で宣言し、while で繰り返す
//   例: repeatToLength("ab", 5) → "ababa"
//
// 2. paddedLabels
//   引数: labels（readonly string[]）
//   引数: width（number）※ そろえる幅。0以上の整数
//   引数: fill（string）※ 末尾を補う文字列。空文字は使わない
//   戻り値: string[]
//     幅を width にそろえたラベルを入力順に並べた配列
//     長いラベル → 先頭から width 文字
//     短いラベル → 末尾を補って width 文字
//     幅が同じラベル → そのまま
//     labels が空 → []
//   条件: 短いラベルを補う文字列は repeatToLength で作る
//   例: paddedLabels(["A", "abcde", ""], 4, "+-") → ["A+-+", "abcd", "+-+-"]
//   例: paddedLabels(["xy"], 0, "_") → [""]
//
// 復習 問5、問12、問13、01章Q05問8、04章Q03問9

export function repeatToLength() {}
