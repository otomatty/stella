// 問14 上限を超えない数値を数える
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Limit
//   数値、または "無制限"
//
// 2. isWithinLimit
//   引数: value（number）
//   引数: limit（Limit）
//   戻り値: boolean
//     limit が "無制限" → true
//     limit が数値で value が limit 以下 → true
//     それ以外 → false
//   条件: "無制限" と === で比べて場合を分ける
//   例: isWithinLimit(3, 3) → true
//
// 3. withinCount
//   引数: values（readonly number[]）
//   引数: limit（Limit）
//   戻り値: number
//     0以上で isWithinLimit が true になる数の件数。空の配列なら 0
//   条件: "無制限" のときも負の数を除く
//   例: withinCount([-1, 0, 1], "無制限") → 2
//   （図は Web の問題ページにあります）
//
// 復習 問5、問10、問13、01章Q06問18、02章Q04問7

// ここから下に書く
