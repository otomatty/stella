// 問17 直角三角形の斜辺の長さと、2点間の移動に必要な歩数を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. hypotenuse
//   引数: a（number）※ 直角をはさむ一方の辺の長さ
//   引数: b（number）※ 直角をはさむもう一方の辺の長さ
//   戻り値: number
//     斜辺の長さ（直角の向かい側の辺の長さ）
//   条件: Math.hypot または Math.sqrt を使う
//   補足: 斜辺の長さは a の2乗と b の2乗を足した値の平方根
//   例: hypotenuse(3, 4) → 5
//   例: hypotenuse(1.5, 2) → 2.5
//
// 2. walkingDistance
//   引数: x1（number）※ 1点目の横の位置
//   引数: y1（number）※ 1点目の縦の位置
//   引数: x2（number）※ 2点目の横の位置
//   引数: y2（number）※ 2点目の縦の位置
//   戻り値: number
//     2点が同じ位置 → 0
//     それ以外 → 直線距離を歩数に直し、整数に切り上げた値
//   条件: 横と縦それぞれの差の大きさを hypotenuse に渡す
//   補足: 歩数は直線距離を0.8で割って求める
//   例: walkingDistance(1, 2, 4, 6) → 7
//   例: walkingDistance(3, 3, 3, 3) → 0
//
// 復習 問3、問4、問8、01章Q01問2、01章Q02問1

export function hypotenuse() {}
