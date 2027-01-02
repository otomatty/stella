// 問15 長方形の外周から額縁の費用を求める
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. perimeter
//   引数: { width, height }（{ width: number; height: number }）
//   戻り値: number
//     幅（width）と高さ（height）の合計の2倍
//   条件: 引数の位置で分割代入する
//   例: perimeter({ width: 3, height: 4 }) → 14
//
// 2. frameCost
//   引数: { width, height, unit }（{ width: number; height: number; unit?: number }）※ unit は単価。省略すると 100。0 も使える
//   戻り値: number
//     幅か高さが 0 以下 → Error を投げる（メッセージは自由）
//     それ以外 → 外周に unit を掛けた値
//   条件:
//     - 引数の位置で分割代入し、省略時の値もそこに書く
//     - 外周は perimeter で求める
//   例: frameCost({ width: 3, height: 4 }) → 1400
//
// 復習 問4、問9、問12、05章Q02問13、05章Q04問7

export function perimeter() {}
