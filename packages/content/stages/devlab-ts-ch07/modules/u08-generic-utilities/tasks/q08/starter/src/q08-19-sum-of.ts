// 問19 fn(要素) の合計
//     例: sumOf([{ p: 100 }, { p: 50 }], (x) => x.p) → 150
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。
//
// 追加する関数も同じファイルから export します。
// groupTotals<T>(items: readonly T[], key: (x: T) => string, amount: (x: T) => number,
//   include: (x: T) => boolean): { key: string; total: number; count: number }[]
// include で選んだ要素だけをキーごとに集め、各グループの合計を sumOf で求めます。
// 選んだ要素での初出順に返し、合計0の組も残します。
// 例 groupTotals([{k:"a",n:0},{k:"b",n:2},{k:"a",n:4},{k:"b",n:-2}],x=>x.k,x=>x.n,x=>x.n!==0) →
//   [{key:"b",total:0,count:2},{key:"a",total:4,count:1}]
//
// 復習 問6、問16、問18、07章Q05問11、07章Q07問9

export function sumOf() {}
