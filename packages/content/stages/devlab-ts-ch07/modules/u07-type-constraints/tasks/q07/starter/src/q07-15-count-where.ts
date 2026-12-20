// 問15 predicate が true の要素の数
//     例: countWhere([1, 2, 3], (n) => n > 1) → 2
// 型変数を使い、unknown で型を置き換えないでください。
//
// 追加する関数も同じファイルから export します。
// countField<T, K extends keyof T>(items: readonly T[], key: K, accept: (value: T[K]) => boolean): number
// 各行の指定項目を判定して、合う行数を countWhere で数えます。
// 例 countField([{id:2,name:"月"},{id:1,name:"星"}],"id",n=>n>1) → 1
//
// 復習 問1、問9、問11、05章Q07問4、07章Q05問4、07章Q06問13

export function countWhere() {}
