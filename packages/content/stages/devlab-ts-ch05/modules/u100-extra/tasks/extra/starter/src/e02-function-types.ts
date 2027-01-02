// 問題
// 型を1つ、関数を4つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 NumberFn
//   数値を1つ受け取って数値を返す関数の型
//   条件: type NumberFn = (x: number) => number と書く
//
// 2. compose
//   引数: f（NumberFn）※ 最初に当てはめる関数
//   引数: g（NumberFn）※ f の結果を受け取る関数
//   戻り値: NumberFn
//     x に f を当てはめ、その結果に g を当てはめる関数
//   例: compose((x) => x + 1, (x) => x * 2)(3) → 8
//
// 3. pipe
//   引数: ...fns（NumberFn[]）※ 当てはめる関数。個数は自由
//   戻り値: NumberFn
//     fns がある → 左から順に当てはめた値を返す関数
//     fns が空 → 入力をそのまま返す関数
//   例: pipe((x) => x + 1, (x) => x * 10)(2) → 30
//   例: pipe()(7) → 7
//
// 4. repeatFn
//   引数: fn（NumberFn）※ 前回の結果を受け取る関数
//   引数: times（number）※ 繰り返す回数。0以上の整数
//   戻り値: NumberFn
//     times が正 → fn を times 回当てはめた値を返す関数
//     times が 0 → 入力をそのまま返す関数
//   例: repeatFn((x) => x * 2, 3)(1) → 8
//   例: repeatFn((x) => x * 2, 0)(5) → 5
//
// 5. makePipeline
//   引数: first（NumberFn）※ 各回の最初に当てはめる関数
//   引数: second（NumberFn）※ 各回で first の結果を受け取る関数
//   引数: times（number）※ 繰り返す回数。0以上の整数
//   引数: ...after（NumberFn[]）※ 繰り返した後に当てはめる関数。個数は自由
//   戻り値: NumberFn
//     first の後に second を当てはめる処理を times 回繰り返す関数
//     繰り返しの後、after を左から1回ずつ当てはめた値を返す
//   条件:
//     - compose で1回分を作り、repeatFn で繰り返し、pipe で after につなぐ
//     - times が 0 なら after だけを当てはめる。after が空なら繰り返しの結果を返す
//   例: makePipeline((x) => x * 5, (x) => x + 1, 0, (x) => x - 2)(7) → 5
//   例: makePipeline((x) => x * 3, (x) => x - 1, 1)(5) → 14
//
// 復習 05章Q05問18、05章Q07問20、05章Q08問19、05章Q10問16

export type NumberFn = unknown;

export function compose() {}

export function pipe() {}

export function repeatFn() {}
