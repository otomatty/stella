// 問19 成功するまで回数を決めて試す
// 関数を2つ書く。どちらも export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. retry
//   引数: times（number）※ 試す回数の上限
//   引数: fn（(attempt: number) => boolean）※ 1から順に、今回の番号を受け取る
//   戻り値: boolean
//     上限までに fn が true を返す → true
//     それ以外（上限が 0 の場合も含む） → false
//   条件:
//     - function で宣言し、for か for-of の中で fn を呼ぶ
//     - 各試行で1回だけ呼び、最初に true が出たところでやめる
//     - map、filter、find、some、every、reduce、forEach は使わない
//   例: retry(3, (attempt) => attempt === 2) → true
//
// 2. retryLog
//   引数: log（number[]）※ 試した番号を追加する配列
//   引数: fn（(attempt: number) => boolean）※ 記録を追加した直後に今回の番号を受け取る
//   引数: times（number）※ 試す回数の上限。省略すると 3
//   戻り値: boolean
//     retry の結果。times が 0 なら1回も試さず false
//   条件:
//     - 省略時の値は引数に times = 3 と書き、型注釈は付けない
//     - retry を使い、fn を呼ぶ直前に実際に試す番号だけを log の末尾に足す
//   例:
//     const log: number[] = [];
//     retryLog(log, (i) => i === 2) → true
//     log → [1, 2]
//
// 復習 問5、問9、問18、05章Q02問1、05章Q04問7

export function retry() {}
