// 問15 駐車料金を求め、無料券や上限を適用する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. parkingFee
//   引数: minutes（number）※ 駐車時間（分）
//   戻り値: number
//     30分以下 → 0円
//     30分より長い → 駐車時間全体に対して30分ごとに200円
//   条件:
//     - if-else か三項演算子で場合を分ける
//     - 30分に満たない端数も30分として数える
//   例: parkingFee(61) → 600
//
// 2. parkingTotal
//   引数: minutes（number）※ 駐車時間（分）。0以上の整数
//   引数: options（{ freeMinutes?: number; cap?: number }）
//     freeMinutes は無料券の分数、cap は料金の上限（円）。どちらも0以上の整数
//   戻り値: number
//     上限があり、計算した料金が上限を超える → cap
//     それ以外 → 計算した料金
//   条件:
//     - minutes から無料券の分を引いた時間で parkingFee を使う
//     - freeMinutes の省略は0分
//     - cap が 0 のときも上限として扱う
//   例: parkingTotal(61, { freeMinutes: 30 }) → 400
//
// 復習 問8、問9、問13、01章Q04問3、02章Q02問12

export function parkingFee() {}
