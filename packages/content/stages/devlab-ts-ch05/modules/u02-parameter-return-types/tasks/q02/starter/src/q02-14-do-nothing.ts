// 問14 空欄や直前と同じ文を飛ばして記録する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. doNothing
//   引数: なし
//   戻り値: void
//   条件:
//     - 戻り値の型を void と明記し、何も処理しない
//     - no-empty-function の検査に備え、中にコメントを1行書く
//   例: doNothing() → undefined
//
// 2. recordIfNew
//   引数: log（string[]）※ 記録済みの行
//   引数: text（string）※ 新しい行の候補
//   戻り値: boolean
//     空か直前の行と同じ → doNothing を呼び、log を変えずに false
//     それ以外 → log の配列そのものの末尾に足して true
//   条件: 判定と記録には text の前後の空白を除いた文字列を使う
//   例:
//     const log = ["x"];
//     recordIfNew(log, " ") → false
//     recordIfNew(log, " x ") → false
//     recordIfNew(log, " a ") → true
//     recordIfNew(log, "x") → true
//     log → ["x", "a", "x"]
//
// 復習 問1、問9、問13、05章Q01問10

export function doNothing() {}
