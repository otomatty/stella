// 問17 同じ数で何回割り切れるかを比べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. divisibleTimes
//   引数: n（number）※ 0以上の整数
//   引数: d（number）※ 割る数。2以上の整数
//   戻り値: number
//     n が 0 → 割らずに 0 回
//     それ以外 → d で割り切れなくなるまでに割った回数
//   条件: function で宣言し、while で繰り返す
//   例: divisibleTimes(48, 2) → 4
//
// 2. mostDivisible
//   引数: values（readonly number[]）※ 0以上の整数の配列
//   引数: divisor（number）※ 割る数。2以上の整数
//   戻り値: number | null
//     要素がある → 最も多く割り切れる元の値
//     空の配列 → null
//   条件:
//     - 回数は divisibleTimes で求める
//     - 回数が同じなら先頭に近い値を選ぶ
//   例: mostDivisible([3, 8, 24], 2) → 8
//
// 復習 問2、問4、問15、04章Q01問18、04章Q03問4

export function divisibleTimes() {}
