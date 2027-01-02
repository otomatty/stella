// 問9 直前の入出金を取り消す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. negate
//   引数: n（number）
//   戻り値: number
//     n の符号を反転した値
//   条件: 関数式を const に代入する
//   例: negate(-2) → 2
//
// 2. cancelEntry
//   引数: balance（number）※ 入出金を反映した現在の残高
//   引数: change（number）※ 直前の入出金。入金は正、出金は負
//   戻り値: number
//     change だけを取り消した残高。change が 0 なら balance のまま
//   条件:
//     - 関数式を const に代入する
//     - change の符号は negate で反転する
//   例: cancelEntry(250, -100) → 350
//   例: cancelEntry(100, 20) → 80
//
// 復習 問1、問8、04章Q01問1

export const negate = function () {};
