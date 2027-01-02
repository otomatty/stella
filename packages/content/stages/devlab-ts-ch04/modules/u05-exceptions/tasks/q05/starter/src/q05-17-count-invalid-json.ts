// 問17 JSON として読めない行の数と位置を調べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. countInvalidJson
//   引数: texts（readonly string[]）
//   戻り値: number
//     JSON として読めない文字列の数。該当する文字列がなければ 0
//   条件: JSON.parse を try-catch で囲む
//   例: countInvalidJson(["1", "{", "[]", "x"]) → 2
//
// 2. invalidRows
//   引数: texts（readonly string[]）
//   戻り値: number[]
//     JSON として読めない行の元の行番号（1始まり）を入力順に並べた配列
//     該当する行がなければ []
//   条件:
//     - 空白だけの行と空文字の行は continue で飛ばす
//     - "null" と "false" は有効な JSON として扱う
//   例: invalidRows([" ", "{", "null", "false", "?"]) → [2, 5]
//
// 復習 問5、問9、問16、04章Q03問11、04章Q04問10

export function countInvalidJson() {}
