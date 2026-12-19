// 問14 message と、省略できる level（"info" か "warn"）。「[INFO] message」の形。省略したら info
//     例: logText("起動", "warn") → "[WARN] 起動"
// 引数と戻り値には型注釈を付けてください。
// 省略できる引数は ? で宣言し、関数の中で ?? や === undefined で省略を扱ってください。
//
// 追加する関数も同じファイルから export します。
// writeLog(lines: string[], message: string, level?: "info" | "warn"): void
// 前後の空白を除いたメッセージが空なら何もしません。それ以外は logText で整え、
// 直前と同じ場合を除いて1行追加します。
// 関数は function で宣言し、上で指定された引数の書き方を守ります。
//
// 復習　問1、問8、問10、05章Q02問14

export function logText() {}
