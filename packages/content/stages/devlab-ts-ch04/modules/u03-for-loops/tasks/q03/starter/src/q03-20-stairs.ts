// 問20 優先度の合計をアスタリスクの長さで表す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. stairs
//   引数: n（number）※ 最長の段の長さ
//   戻り値: string[]
//     "*" が1個、2個、…、n 個と増える文字列の配列。n が 0 なら []
//   条件:
//     - function で宣言し、for か for-of で繰り返す
//     - map、filter、reduce、forEach は使わない
//   例: stairs(3) → ["*", "**", "***"]
//
// 2. progressBars
//   引数: groups（readonly (readonly ("high" | "middle" | "low")[])[]）
//   戻り値: string[]
//     行ごとに、優先度の合計と同じ数の "*" を並べた文字列
//     文字列の長さは最大10。空行は ""、行がなければ []
//   条件:
//     - switch で優先度を分け、"high" は 3、"middle" は 2、"low" は 1 に換算する
//     - stairs で階段を一度だけ作り、対応する長さの文字列を選ぶ
//   例: progressBars([["high", "low"], [], ["middle"]]) → ["****", "", "**"]
//
// 復習 問7、問15、問18、04章Q01問18、04章Q02問20

export function stairs() {}
