// 問6 倍数を判定し、余りに応じて箱の数を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isMultipleOf
//   引数: n（number）※ 0や負の数もある
//   引数: base（number）※ 0以外の整数
//   戻り値: boolean
//     n が base の倍数（0も含む） → true
//     それ以外 → false
//   例: isMultipleOf(12, 4) → true
//   例: isMultipleOf(0, 2) → true
//
// 2. boxesNeeded
//   引数: n（number）※ 品物の数。0以上の整数
//   引数: size（number）※ 1箱に入る品物の数。1以上の整数
//   戻り値: number
//     品物が0個 → 0
//     品物がある → 全部を詰めるのに必要な最少の箱数
//   条件:
//     - isMultipleOf で余りがあるかを調べる
//     - 最後の箱に空きがあっても1箱と数える
//   例: boxesNeeded(13, 4) → 4
//   例: boxesNeeded(12, 4) → 3
//   （図は Web の問題ページにあります）
//
// 復習 問5、01章Q02問8

export function isMultipleOf() {}
