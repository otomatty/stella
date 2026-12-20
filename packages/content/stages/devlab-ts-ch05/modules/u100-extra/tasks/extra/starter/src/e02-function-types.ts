// 問題
// 1. 型 NumberFn を、「数値を1つ受け取って数値を返す関数」の型として定義して export してください
//    （type NumberFn = (x: number) => number）
//
// 2. compose(f, g) を書いてください
//    「x に f を当てはめ、その結果に g を当てはめる」関数（x => g(f(x))）を返す。引数も戻り値も NumberFn
//
// 3. pipe(...fns) を書いてください
//    渡された関数を前から順に当てはめる関数を返す。関数が1つもなければ、x をそのまま返す関数を返す
//    例: pipe((x) => x + 1, (x) => x * 10)(2) → 30
//
// 4. repeatFn(fn, times) を書いてください
//    fn を times 回当てはめる関数を返す
//    例: repeatFn((x) => x * 2, 3)(1) → 8
//
// 追加する関数も同じファイルから export します。
// makePipeline(first: NumberFn, second: NumberFn, times: number, ...after: NumberFn[]): NumberFn
// compose で作った「first の後に second」の処理を repeatFn で times 回繰り返し、
// 最後に after を左から順に1回ずつ実行する関数を pipe で作ります。times は0以上の整数です。
//
// 復習 05章Q05問18、05章Q07問20、05章Q08問19、05章Q10問16

export type NumberFn = unknown;

export function compose() {}

export function pipe() {}

export function repeatFn() {}
