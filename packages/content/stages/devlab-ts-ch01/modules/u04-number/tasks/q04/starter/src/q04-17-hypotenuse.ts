// 問17 直角三角形の2辺から、斜辺の長さを返す（Math.hypot または Math.sqrt）
// 引数: a、b（どちらも number。直角をはさむ 2 辺の長さ）
// 出力: 斜辺の長さ（number）。a の 2 乗と b の 2 乗を足した値の平方根。Math.hypot または Math.sqrt を使う
// 例:
//   hypotenuse(3, 4) → 5
//   hypotenuse(5, 12) → 13
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (number, number)、戻り値の型は number になる。
//
// 追加する関数も同じファイルから export します。
// walkingDistance(x1: number, y1: number, x2: number, y2: number): number
// 2点間の横と縦の差を使い、直線距離を hypotenuse で計算します。
// 歩数に換算するため、0.8で割って整数に切り上げます。
// 例　walkingDistance(1,2,4,6) → 7
//
// 復習　問3、問4、問8、01章Q01問2、01章Q02問1

export function hypotenuse() {}
