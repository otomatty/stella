// 問18 偶数と奇数を判定し、ゼロは別に数える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. parityLabel
//   引数: n（number）※ 整数
//   戻り値: "偶数" | "奇数"
//     偶数 → "偶数"
//     奇数 → "奇数"
//   条件: 三項演算子で場合を分ける
//   例: parityLabel(7) → "奇数"
//
// 2. signCounts
//   引数: ns（readonly number[]）※ 整数の配列
//   戻り値: { even: number; odd: number; zeros: number }
//     even → 0 以外の偶数の件数
//     odd → 奇数の件数
//     zeros → 0 の件数
//   条件:
//     - 0 以外は正負に関係なく parityLabel で分ける
//     - 空の配列ではすべての件数が 0
//   例: signCounts([-3, -2, 0, 1, 2]) → { even: 2, odd: 2, zeros: 1 }
//
// 復習 問3、問7、問12、01章Q06問3、02章Q04問7

export function parityLabel() {}
