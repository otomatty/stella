// 問18 log の末尾に "call(x)" を足してから、fn(x) の結果を返す
//     例: withLog(log, (n) => n * 2, 5) → 10（log に "call(5)" が足される）
// 引数と戻り値には型注釈を付けてください。
// withLog の引数は log: string[], fn: (n: number) => number, x: number です。
//
// 追加する関数も同じファイルから export します。
// mapLogged(log: string[], values: readonly number[], fn: (n: number) => number, limit?: number): number[]
// 先頭から limit 件（省略なら全て、0以上の整数）だけを withLog で処理します。
// 例 mapLogged([],[1,2],n=>n*2) → [2,4]
// 指定した上限が0以上の整数でない場合は、記録もコールバックの実行もせず、RangeError を投げます。
//
// 復習 問9、問12、問17、05章Q02問1、05章Q03問13

export function withLog() {}
