// 問15 2進数の桁数を数えて上限と比べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. bitLength
//   引数: n（number）※ 0以上の整数
//   戻り値: number
//     n を2進数で書いたときの桁数。n が 0 なら 1
//   条件: function で宣言し、0 でも1回実行できる do-while で繰り返す
//   例: bitLength(10) → 4
//
// 2. bitClass
//   引数: value（number）※ 0以上の整数
//   引数: limit（number）※ 桁数の上限。1以上
//   戻り値: "余裕" | "上限" | "超過"
//     桁数が limit より少ない → "余裕"
//     桁数が limit と同じ → "上限"
//     桁数が limit より多い → "超過"
//   条件: 桁数は bitLength で求める
//   例: bitClass(0, 1) → "上限"
//
// 復習 問1、問2、問14、03章Q02問17、04章Q01問11

export function bitLength() {}
