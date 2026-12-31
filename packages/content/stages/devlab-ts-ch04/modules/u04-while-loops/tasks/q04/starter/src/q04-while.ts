// 問題
// 整数の集計と2進数の表示に使う関数を4つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. toBinary
//   引数: n（number）
//   戻り値: string
//     n が負の数か整数以外 → Error を投げる（メッセージは自由）
//     n が 0 → "0"
//     それ以外 → n を2進数で表した文字列
//   条件:
//     - function で宣言し、while で繰り返す
//     - 2 で割った余りを文字列の前に足していく
//     - toString(2) は使わない
//   例: toBinary(10) → "1010"
//   例: toBinary(-1) → Error を投げる
//
// 2. firstPowerOver
//   引数: base（number）※ 繰り返し掛ける数
//   引数: limit（number）※ 超える基準
//   戻り値: number
//     base が 2 未満 → Error を投げる（メッセージは自由）
//     それ以外 → base の1乗、2乗、…のうち、初めて limit を超えた値
//   条件: function で宣言し、回数が決まっていないため while で繰り返す
//   例: firstPowerOver(3, 9) → 27
//   例: firstPowerOver(1, 10) → Error を投げる
//
// 3. sumUntilNegative
//   引数: numbers（readonly number[]）
//   戻り値: { sum: number; count: number }
//     sum → 足した数の合計。1つも足さなければ 0
//     count → 足した数の個数
//   条件:
//     - function で宣言する
//     - 先頭から読み、負の数で break し、0 は continue で飛ばす
//   例: sumUntilNegative([3, 0, 4, -1, 5]) → { sum: 7, count: 2 }
//
// 4. binarySummary
//   引数: items（readonly number[]）※ 整数の配列
//   戻り値: { binary: string; count: number; next: number }
//     binary → 集計した合計を2進数にした文字列
//     count → 集計で足した整数の件数
//     next → 合計を超える最小の2の正の整数乗
//   条件:
//     - sumUntilNegative で、0 を飛ばして負の数の手前まで集計する
//     - 合計の2進数表示は toBinary で求める
//     - 合計を超える2の累乗は firstPowerOver で求める
//   例: binarySummary([3, 0, 5, -1, 3]) → { binary: "1000", count: 2, next: 16 }
//   例: binarySummary([0, -1, 9]) → { binary: "0", count: 0, next: 2 }
//
// 復習 問3、問18、問20、04章Q01問7、04章Q02問3、04章Q03問15

export function toBinary() {}

export function firstPowerOver() {}

export function sumUntilNegative() {}
