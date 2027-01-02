// 問18 関数を呼ぶ直前に記録を残す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. withLog
//   引数: log（string[]）※ 記録を追加する配列
//   引数: fn（(n: number) => number）※ 記録を追加した直後に x を受け取る
//   引数: x（number）
//   戻り値: number
//     fn を1回呼んだ結果
//   条件: fn を呼ぶ前に、渡された x を毎回 "call(5)" の形で log の末尾に足す
//   例:
//     const log = ["先"];
//     withLog(log, (n) => n * 2, 5) → 10
//     log → ["先", "call(5)"]
//
// 2. mapLogged
//   引数: log（string[]）※ 記録を追加する配列
//   引数: values（readonly number[]）
//   引数: fn（(n: number) => number）※ 対象の要素を入力順に1回ずつ受け取る
//   引数: limit?（number）※ 上限。0以上の整数。省略すると全件
//   戻り値: number[]
//     limit を渡し、その値が0以上の整数でない → RangeError を投げる（メッセージは自由）
//     それ以外 → 先頭から最大 limit 件を変換し、入力順に並べた配列
//   条件:
//     - 不正な上限なら、記録も fn の呼び出しもしない
//     - 対象の要素を withLog で処理する。上限が 0 なら何も処理しない
//   例:
//     const log = ["前"];
//     mapLogged(log, [4, 2, 3], (n) => n - 1, 2) → [3, 1]
//     log → ["前", "call(4)", "call(2)"]
//
// 復習 問9、問12、問17、05章Q02問1、05章Q03問13

export function withLog() {}
