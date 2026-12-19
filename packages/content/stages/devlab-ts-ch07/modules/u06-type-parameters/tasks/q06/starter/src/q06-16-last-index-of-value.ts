// 問16 value が最後に出てくる番号。なければ -1
//     例: lastIndexOfValue(["a", "b", "a"], "a") → 2
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にします。
//
// 追加する関数も同じファイルから export します。
// afterLast<T>(items: readonly T[], target: T): { index: number; tail: T[] } | undefined
// lastIndexOfValue で最後の一致位置を探し、位置とその後ろの要素をコピーして返します。
// 該当なしは undefined。比較は lastIndexOf と同じです。
// 例　afterLast(Object.freeze([0,1,0,2]),0) → {index:2,tail:[2]}
//
// 復習　問3、問11、問12、02章Q05問18、03章Q03問9

export function lastIndexOfValue() {}
