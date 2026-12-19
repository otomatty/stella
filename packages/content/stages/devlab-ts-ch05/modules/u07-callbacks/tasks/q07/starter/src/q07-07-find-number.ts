// 問7 predicate が true になる最初の要素。なければ undefined
//     例: findNumber([1, 5, 8], (n) => n > 4) → 5
// 引数と戻り値には型注釈を付けてください。
// findNumber の引数は numbers: readonly number[], predicate: (n: number) => boolean です。
// map、filter、find、some、every、reduce などは使わず、for-of や for で回してコールバックを直接呼んでください。
// 結果が確定した後の要素では predicate を呼びません。
//
// 追加する関数も同じファイルから export します。
// firstOr(numbers: readonly number[], predicate: (n: number) => boolean, fallback: number): number
// findNumber を呼び、一致なしのときだけ fallback を返します。最初の一致より後の要素には predicate を呼びません。
// 例　firstOr([1,0,-1],n=>n<=0,8) → 0
// findNumber は function で宣言し、for または for-of の中で渡された関数を呼びます。
//
// 復習　問5、問6、03章Q03問4、05章Q03問11

export function findNumber() {}
