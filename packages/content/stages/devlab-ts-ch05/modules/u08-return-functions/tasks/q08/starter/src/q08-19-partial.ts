// 問19 2つの数を受け取る関数 fn と a を受け取り、b だけを受け取って fn(a, b) を返す関数を返す
//     例: partial((a, b) => a - b, 10)(3) → 7
// 引数には型注釈を付け、戻り値の型は (x: number) => number のように書いてください。
//
// 追加する関数も同じファイルから export します。
// makeFold(fn: (total: number, value: number) => number, start: number): (...values: number[]) => number
// 呼び出すたびに前回の合計を出発点にします。各値について partial で合計を第1引数に固定し、
// 第2引数に値を渡して順に更新します。引数なしなら現時点の合計です。
//
// 復習　問7、問9、問15、05章Q05問1、05章Q07問10

export function partial() {}
