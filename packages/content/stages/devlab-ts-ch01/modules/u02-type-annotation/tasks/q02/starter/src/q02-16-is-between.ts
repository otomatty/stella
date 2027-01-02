// 問16 数や時刻が範囲に入るか調べる
// 関数を2つ書く。どちらも function で宣言し、export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isBetween
//   引数: value（number）※ 調べる数
//   引数: min（number）※ 下限
//   引数: max（number）※ 上限
//   戻り値: boolean
//     value が min 以上かつ max 以下 → true
//     それ以外 → false
//   例: isBetween(5, 1, 10) → true
//   例: isBetween(10, 1, 10) → true
//
// 2. overlaps
//   引数: start（number）※ 開始時刻。0〜23の整数
//   引数: end（number）※ 終了時刻。0〜23の整数
//   引数: hour（number）※ 調べる時刻。0〜23の整数
//   戻り値: boolean
//     同じ日で、hour が開始から終了まで（両端を含む） → true
//     日をまたぎ、hour が開始以降か終了以前 → true
//     それ以外 → false
//   条件:
//     - start が end より大きければ日をまたぐ
//     - 同じ日の判定に isBetween を使う
//     - start と end が同じなら、その時刻だけ範囲に入る
//   例: overlaps(9, 17, 9) → true
//   例: overlaps(22, 3, 1) → true
//   （図は Web の問題ページにあります）
//
// 復習 問3、問13、01章Q01問14

export function isBetween() {}
