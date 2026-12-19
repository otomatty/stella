// 問12 fn の値の小さい順に並べた新しい配列（同じなら元の順）
//     例: sortByNumber(["ccc", "a"], (s) => s.length) → ["a", "ccc"]
// 型変数を使い、unknown で型を置き換えないでください。
//
// 追加する関数も同じファイルから export します。
// ranked<T, K extends keyof T>(items: readonly T[], score: (row: T) => number, field: K, limit: number): T[K][]
// sortByNumber で昇順に並べ、先頭 limit 件の field の値を返します。limit は0以上の整数です。
// 例　ranked([{id:2,name:"月"},{id:1,name:"星"}],x=>x.id,"name",1) → ["星"]
//
// 復習　問4、問9、問10、05章Q07問15、07章Q02問15、07章Q06問10

export function sortByNumber() {}
