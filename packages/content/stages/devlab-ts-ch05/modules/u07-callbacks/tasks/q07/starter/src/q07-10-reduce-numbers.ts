// 問10 initial から始めて、fn(ここまでの値, 要素) で1つの値にまとめる
//     例: reduceNumbers([1, 2, 3], (acc, n) => acc + n, 0) → 6
// 引数と戻り値には型注釈を付けてください。
// reduceNumbers の引数は numbers: readonly number[], fn: (acc: number, n: number) => number,
// initial: number です。
// map、filter、find、some、every、reduce などは使わず、for-of や for で回してコールバックを直接呼んでください。
//
// 追加する関数も同じファイルから export します。
// sumSelected(numbers: readonly number[], keep: (n: number) => boolean, initial: number): number
// reduceNumbers を使い、条件に合う値だけを初期値に加えます。
// 例　sumSelected([1,-2,4],n=>n>0,10) → 15
// reduceNumbers は function で宣言し、for または for-of の中で渡された関数を呼びます。
//
// 復習　問4、問9、05章Q02問13、05章Q05問1

export function reduceNumbers() {}
