// 問18 信号を順に見て目標まで進めるか調べる
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Signal
//   "red"、"yellow"、"green" のどれか
//   条件: type と | でリテラル型のユニオンを定義する
//
// 2. canGo
//   引数: signal（Signal）
//   戻り値: boolean
//     signal が "green" → true
//     signal が "red" か "yellow" → false
//   例: canGo("yellow") → false
//
// 3. travel
//   引数: signals（readonly Signal[]）※ 経路上の信号
//   引数: target（number）※ 目標の歩数。0以上の整数
//   戻り値: "到着" | "停止" | "移動中"
//     target が 0、または目標の歩数に達した → "到着"
//     到着前に進めない信号に出会った → "停止"
//     止まらずに信号を使い切り、目標の歩数に届かない → "移動中"
//   条件:
//     - 先頭から canGo が true の間だけ1歩ずつ進む
//     - 到着したら残りの信号は見ない
//   例: travel(["green", "red"], 1) → "到着"
//   例: travel([], 0) → "到着"
//   （図は Web の問題ページにあります）
//
// 復習 問1、問9、問17、02章Q04問1、03章Q01問17

// ここから下に書く
