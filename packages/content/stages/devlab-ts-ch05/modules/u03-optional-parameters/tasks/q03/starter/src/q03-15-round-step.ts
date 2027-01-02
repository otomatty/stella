// 問15 数値を最も近い倍数に丸める
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. roundStep
//   引数: n（number）
//   引数: step?（number）※ 丸める幅。正の数。省略すると 1
//   戻り値: number
//     n に最も近い step の倍数。同じ距離なら大きい方
//   条件: 省略は ?? か === undefined で調べる
//   例: roundStep(17, 5) → 15
//
// 2. roundedMean
//   引数: numbers（readonly number[]）
//   引数: step?（number）※ 丸める幅。正の数。省略すると 1
//   戻り値: number | undefined
//     空の配列 → undefined
//     それ以外 → 平均を roundStep で丸めた値
//   例: roundedMean([10, 11]) → 11
//
// 復習 問2、問7、問11、01章Q04問1、05章Q01問19

export function roundStep() {}
