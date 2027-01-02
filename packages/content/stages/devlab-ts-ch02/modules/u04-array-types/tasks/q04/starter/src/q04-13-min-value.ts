// 問13 最小値と、最大値から最小値を引いた値を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. minValue
//   引数: numbers（readonly number[]）
//   戻り値: number
//     空の配列 → Error を投げる（メッセージは自由）
//     それ以外 → 最小値
//   例: minValue([3, 9, 2]) → 2
//   例: minValue([]) → Error を投げる
//
// 2. spreadOf
//   引数: numbers（readonly number[]）
//   戻り値: number
//     空の配列 → 0
//     それ以外 → 最大値から最小値を引いた値（要素が1つなら0）
//   条件: 空の配列でなければ、最小値は minValue で求める
//   例: spreadOf([-4, -2, -1]) → 3
//   例: spreadOf([7]) → 0
//
// 復習 問3、問7、問12、01章Q04問4

export function minValue() {}
