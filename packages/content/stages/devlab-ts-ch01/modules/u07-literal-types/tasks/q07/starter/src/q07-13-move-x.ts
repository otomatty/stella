// 問13 左右に1つ動いたあとの位置を求める
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. moveX
//   引数: x（number）※ 今の位置
//   引数: direction（"left" | "right"）※ 動く向き
//   戻り値: number
//     direction が "left" → x を1減らした値
//     direction が "right" → x を1増やした値
//   条件: direction の型はリテラル型を | でつなぐ
//   例: moveX(5, "left") → 4
//   例: moveX(5, "right") → 6
//
// 2. moveOnLine
//   引数: x（number）※ 今の位置
//   引数: direction（"left" | "right"）※ 動く向き
//   引数: max（number）※ 位置の上限。0以上
//   戻り値: number
//     moveX の結果が0より小さい → 0
//     moveX の結果が max より大きい → max
//     それ以外 → moveX の結果をそのまま返す
//   例: moveOnLine(2, "left", 4) → 1
//   例: moveOnLine(0, "left", 4) → 0
//   （図は Web の問題ページにあります）
//
// 復習 問1、問9、01章Q04問9

export function moveX() {}
