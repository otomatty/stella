// 問19 JSON を検査し、成功でも失敗でも記録を残す
// finally の中の処理は、try や catch で値を返すときにも実行される。
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. checkWithLog
//   引数: log（string[]）※ 検査の記録
//   引数: text（string）
//   戻り値: boolean
//     JSON として読める → true
//     読めない → false
//   条件:
//     - function で宣言し、JSON.parse を try-catch で囲む
//     - finally で log の末尾に "checked" を1回足す
//   例: checkWithLog([], "1") → true
//
// 2. inspectUntilBad
//   引数: log（string[]）※ 検査の記録
//   引数: texts（readonly string[]）
//   戻り値: number
//     読み取りに成功した行数。1行も成功しなければ 0
//   条件:
//     - 空文字や空白だけの行は記録せず飛ばす
//     - 先頭から checkWithLog で調べ、最初の失敗で打ち切る
//     - 失敗した1行も含めて検査した行を1回ずつ記録し、元の記録も残す
//   例: inspectUntilBad([], ["0", "false", "{", "1"]) → 2
//
// 復習 問5、問10、問17、04章Q03問15、04章Q04問11

export function checkWithLog() {}
