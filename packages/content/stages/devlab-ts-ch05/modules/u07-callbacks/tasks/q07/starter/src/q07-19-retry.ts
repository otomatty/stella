// 問19 fn が true を返すまで、最大 times 回呼ぶ。fn には1から数えた回数を渡す。
// 成功すれば true、すべて失敗すれば false
//     例: retry(3, (attempt) => attempt === 2) → true
// 引数と戻り値には型注釈を付けてください。
// retry の引数は times: number, fn: (attempt: number) => boolean です。
// for で回数を数えながら、コールバックを直接呼んでください。
//
// 追加する関数も同じファイルから export します。
// retryLog(log: number[], fn: (attempt: number) => boolean, times = 3): boolean
// retry を使い、実際に試した番号のみ fn を呼ぶ直前に log に追加します。
// 省略時は最大3回、0なら1回も試さず false です。
// 例 retryLog([],()=>false,0) → false
// retry は function で宣言し、for または for-of の中で渡された関数を呼びます。
//
// 復習 問5、問9、問18、05章Q02問1、05章Q04問7

export function retry() {}
