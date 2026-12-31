// 問7 左に90度ずつ回転したあとの方角を返す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. turnLeft
//   引数: direction（"N" | "E" | "S" | "W"）※ 回転前の方角
//   戻り値: "N" | "E" | "S" | "W"
//     "N" → "W"
//     "W" → "S"
//     "S" → "E"
//     "E" → "N"
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//   例: turnLeft("N") → "W"
//
// 2. turn
//   引数: direction（"N" | "E" | "S" | "W"）※ 回転前の方角
//   引数: times（number）※ 回転する回数。0以上の整数
//   戻り値: "N" | "E" | "S" | "W"
//     0回 → direction
//     1回以上 → 左に90度ずつ指定回数だけ回った方角
//   条件: 1回の回転には turnLeft を使う。4回ごとに元の方角に戻る
//   例: turn("W", 2) → "E"
//   例: turn("N", 0) → "N"
//
// 復習 問2、問6、03章Q02問1

export function turnLeft() {}
