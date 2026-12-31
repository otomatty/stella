// 問16 待ち時間の合計が上限を超えるか調べる
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Delay
//   秒数を表す数値、または "now"
//
// 2. delayMs
//   引数: delay（Delay）
//   戻り値: number
//     delay が数値 → ミリ秒に換算した値
//     delay が "now" → 0
//   条件: "now" と === で比べて場合を分ける
//   例: delayMs(1.5) → 1500
//
// 3. waitBudget
//   引数: delays（readonly Delay[]）※ 各要素は0以上の秒数か "now"
//   引数: options（{ maximum?: number }）※ maximum は上限（ミリ秒）
//   戻り値: number | "超過"
//     上限があり、合計が上限より大きい → "超過"
//     それ以外 → ミリ秒に換算した合計（空の配列の合計は 0）
//   条件: 各要素の換算には delayMs を使う。上限の 0 も有効
//   例: waitBudget([1, "now", 0.5], { maximum: 1500 }) → 1500
//   例: waitBudget(["now", 1], { maximum: 0 }) → "超過"
//
// 復習 問6、問14、問15、02章Q02問17、02章Q04問1

// ここから下に書く
