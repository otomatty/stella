// 問18 測定時間を秒で表示して記録する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. secondsText
//   引数: ms（number）※ ミリ秒
//   戻り値: string
//     1000で割った秒数を、小数第1位まで表示した "1.5秒" の形
//   例: secondsText(1500) → "1.5秒"
//
// 2. timeLog
//   引数: lines（string[]）※ 記録済みの行
//   引数: values（readonly number[]）※ 測定したミリ秒
//   戻り値: number
//     有効な測定の件数。有効な測定がなければ 0
//   条件:
//     - 0以上の有限な値だけを数え、ミリ秒のまま合計する
//     - 合計は secondsText で表示し、有効な測定がなければ "記録なし" とする
//     - lines の配列そのものの末尾に表示を1行足す
//   例:
//     const lines = ["先"];
//     timeLog(lines, [1200, 0, -1, 400, Infinity]) → 3
//     timeLog(lines, [NaN]) → 0
//     lines → ["先", "1.6秒", "記録なし"]
//
// 復習 問12、問13、問17、01章Q04問10、05章Q01問19

export function secondsText() {}
