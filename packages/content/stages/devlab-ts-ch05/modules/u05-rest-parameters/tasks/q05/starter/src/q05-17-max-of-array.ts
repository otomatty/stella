// 問17 配列の中から最大値を求める
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. maxOfArray
//   引数: numbers（readonly number[]）
//   戻り値: number
//     配列に数値がある → 最も大きい数値
//     空の配列 → Error を投げる（メッセージは自由）
//   条件: 配列を `...` で展開して Math.max に渡す（スプレッド構文）
//   例: maxOfArray([3, 9, 2]) → 9
//
// 2. rowMaxima
//   引数: ...rows（(readonly number[])[]）※ 各配列が1行。個数は自由
//   戻り値: (number | undefined)[]
//     行ごとの最大値を渡された順に並べた配列。空行には undefined を入れる
//     引数が1つもない → []
//   条件:
//     - 空でない行の最大値は maxOfArray で求める
//     - 元の配列は変えない
//   例: rowMaxima([-3, -5], [], [2, 7]) → [-3, undefined, 7]
//
// 復習 問2、問12、問16、05章Q01問19、05章Q02問13

export function maxOfArray() {}
