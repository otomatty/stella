// 問11 数値を比べ、測定値は丸めてから判定する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. compareText
//   引数: a（number）
//   引数: b（number）
//   戻り値: string
//     a が大きい → "a のほうが大きい"
//     b が大きい → "b のほうが大きい"
//     同じ値 → "同じ"
//   条件: if-else か三項演算子で場合を分ける
//   例: compareText(-2, -1) → "b のほうが大きい"
//
// 2. compareReading
//   引数: a（number）※ 1つ目の測定値
//   引数: b（number）※ 2つ目の測定値
//   戻り値: string
//     片方でも有限でない（NaN や Infinity） → "判定不可"
//     両方とも有限 → 丸めた値を compareText で比べた結果
//   条件: 小数第1位に四捨五入する。10倍して Math.round を使い、10で割る
//   例: compareReading(2.14, 2.11) → "同じ"
//
// 復習 問2、問7、01章Q04問19、01章Q07問17

export function compareText() {}
