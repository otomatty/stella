// 問12 数字を1文字ずつ足し、合計が最大の要素を探す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. digitTotal
//   引数: text（string）
//   戻り値: number
//     数字（0〜9）を1文字ずつ数値にして足した合計。数字がなければ 0
//   条件:
//     - function で宣言し、for か for-of で繰り返す
//     - map、filter、reduce、forEach は使わない
//   例: digitTotal("a1b2c3") → 6
//
// 2. digitLeader
//   引数: items（readonly string[]）
//   戻り値: number | undefined
//     要素がある → 数字の合計が最大の要素の位置（0始まり）
//     空の配列 → undefined
//   条件:
//     - 合計は digitTotal で求める
//     - 同じ合計なら先頭に近い方を選ぶ
//   例: digitLeader(["a", "b45", "9c"]) → 1
//
// 復習 問1、問10、問11、04章Q01問7、04章Q02問16

export function digitTotal() {}
