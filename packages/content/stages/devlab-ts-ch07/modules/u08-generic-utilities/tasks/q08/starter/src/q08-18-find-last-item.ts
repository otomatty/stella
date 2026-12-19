// 問18 predicate が true の最後の要素。なければ undefined（後ろから for 文で探す）
//     例: findLastItem([1, 4, 6, 7], (n) => n % 2 === 0) → 6
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。
// 末尾から逆順に、undefined を含む要素を1回ずつ判定し、最初の一致で止めます。
//
// 追加する関数も同じファイルから export します。
// lastFields<T, K extends keyof T>(groups: readonly (readonly T[])[], key: K,
//   accept: (value: T[K]) => boolean): (T[K] | undefined)[]
// グループごとに findLastItem を使い、
// 指定した項目が判定を通った最後の要素からその項目の値を取り出します。該当しない組も undefined として残します。
// 例　lastFields([[{n:0},{n:1},{n:2}],[],[{n:0}]],"n",x=>x%2===0) → [2,undefined,0]
//
// 復習　問14、問16、問17、07章Q02問13、07章Q06問16、07章Q07問18

export function findLastItem() {}
