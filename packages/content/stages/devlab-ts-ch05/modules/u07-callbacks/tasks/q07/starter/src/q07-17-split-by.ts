// 問17 predicate が true の要素と false の要素に分け、[true の配列, false の配列] を返す
//     例: splitBy([1, 2, 3], (n) => n > 1) → [[2, 3], [1]]
// 引数と戻り値には型注釈を付けてください。
// splitBy の引数は numbers: readonly number[], predicate: (n: number) => boolean です。
// map、filter、find、some、every、reduce などは使わず、for-of や for で回してコールバックを直接呼んでください。
// predicate は要素ごとに1回だけ、入力順に呼びます。
//
// 追加する関数も同じファイルから export します。
// groupTotals(test: (n: number) => boolean, ...groups: (readonly number[])[]): [number, number]
// 各配列を splitBy で分け、条件を満たす値の合計と、残りの合計をこの順で返します。
// 例　groupTotals(n=>n>=0,[1,-2],[3,-4]) → [4,-6]
// splitBy は function で宣言し、for または for-of の中で渡された関数を呼びます。
//
// 復習　問2、問4、問16、05章Q02問13、05章Q05問18

export function splitBy() {}
