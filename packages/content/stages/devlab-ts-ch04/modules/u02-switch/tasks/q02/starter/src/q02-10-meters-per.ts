// 問10 区間ごとの距離をメートルにそろえて合計する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. metersPer
//   引数: unit（"mm" | "cm" | "m" | "km"）※ 距離の単位
//   戻り値: number
//     "mm" → 0.001
//     "cm" → 0.01
//     "m" → 1
//     "km" → 1000
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//   例: metersPer("km") → 1000
//
// 2. routeMeters
//   引数: parts（readonly { amount: number; unit: "mm" | "cm" | "m" | "km" }[]）
//     各区間の距離（amount）と単位（unit）の配列
//   戻り値: number
//     負の距離がある → Error を投げる（メッセージは自由）
//     区間がない → 0
//     それ以外 → メートルに換算した距離の合計
//   条件: 距離は amount に metersPer が返す値を掛けて換算する
//   例: routeMeters([{ amount: 1, unit: "km" }, { amount: 60, unit: "cm" }]) → 1000.6
//   例: routeMeters([{ amount: -1, unit: "m" }]) → Error を投げる
//
// 復習 問3、問9、03章Q02問14、04章Q01問1

export function metersPer() {}
