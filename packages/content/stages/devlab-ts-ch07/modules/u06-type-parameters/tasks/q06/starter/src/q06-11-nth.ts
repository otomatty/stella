// 問11 index 番目の要素を返す。負の数なら後ろから数える（-1 が最後）。範囲外なら undefined
//     例: nth(["a", "b", "c"], -1) → "c"
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にします。
//
// 追加する関数も同じファイルから export します。
// atIndices<T>(items: readonly T[], ...indexes: number[]): (T | undefined)[]
// nth で各位置を読みます。負の位置や重複も許し、範囲外も結果に残します。
// 例　atIndices([1,0],-2,-1,1,2,-3) → [1,0,0,undefined,undefined]
//
// 復習　問2、問3、問10、05章Q05問1、07章Q02問13

export function nth() {}
