// 問19 数値を丸め、前の値からの増減率を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. roundTo2
//   引数: n（number）
//   戻り値: number
//     n を小数第2位までに四捨五入した値
//   補足: Math.round が使える
//   例: roundTo2(1.234) → 1.23
//   例: roundTo2(1.125) → 1.13
//
// 2. growthRate
//   引数: before（number）※ 前の値
//   引数: after（number）※ 後の値
//   戻り値: number
//     どちらかが有限でないか、before が0以下 → Error を投げる
//     それ以外 → 増減率を小数第2位までに丸めた値
//   条件:
//     - 増減率の丸めには roundTo2 を使う
//     - Error のメッセージは自由
//   補足: 増減率は（後の値 − 前の値）÷ 前の値 × 100
//   例: growthRate(3, 4) → 33.33
//   例: growthRate(0, 1) → Error を投げる
//
// 復習 問1、問12、問13、01章Q01問4、01章Q02問7

export function roundTo2() {}
