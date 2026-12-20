// 問19 keyFn(要素) が返すキーごとの数。キーの型は文字列に限る（K extends string）。
// 戻り値は Partial<Record<K, number>>
//     例: countByKey(["apple", "avocado", "banana"], (w) => w.slice(0, 1)) → { a: 2, b: 1 }
// 型変数を unknown で置き換えないでください。
// __proto__ や constructor も通常のキーとして数えます。
// 継承した値は数に含めず、Object.hasOwn と Object.defineProperty を使えます。
//
// 追加する関数も同じファイルから export します。
// countChosen<T, K extends string>(rows: readonly T[], allowed: readonly K[],
//   classify: (row: T) => K): { key: K; count: number }[]
// countByKey で集計し、allowed にあるキーだけをその順に1度ずつ返します。出現しないキーの件数は0です。
// 例 countChosen([2,4,7],["odd","other","odd"],n=>n%2===0?"even":"odd") → [{key:"odd",count:1},
//   {key:"other",count:0}]
//
// 復習 問15、問16、問17、07章Q03問10、07章Q05問17、07章Q06問13

export function countByKey() {}
