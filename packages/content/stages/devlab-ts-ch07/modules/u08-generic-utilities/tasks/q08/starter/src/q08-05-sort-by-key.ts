// 問5 keyFn(要素) の数値の小さい順に並べた新しい配列（同じなら元の順）
//     例: sortByKey([{ n: 2 }, { n: 1 }], (x) => x.n) → [{ n: 1 }, { n: 2 }]
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。
//
// 追加する関数も同じファイルから export します。
// uniqueSorted<T>(items: readonly T[], key: (item: T) => string | number, rank: (item: T) => number): T[]
// 先に key で重複を除いて最初の要素だけを残し、その後 sortByKey で rank の昇順にします。
// 両方の順を守り、入力を変えません。
// 例　uniqueSorted(Object.freeze([{id:1,v:3},{id:2,v:1},{id:1,v:0},{id:3,v:1}]),x=>x.id,x=>x.v) →
//   [{id:2,v:1},{id:3,v:1},{id:1,v:3}]
//
// 復習　問3、問4、07章Q02問15、07章Q06問14、07章Q07問12

export function sortByKey() {}
