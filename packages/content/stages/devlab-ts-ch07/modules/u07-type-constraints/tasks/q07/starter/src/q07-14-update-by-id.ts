// 問14 id が一致する要素だけを patch（Partial<T>）で上書きした新しい配列
//     例: updateById(rows, 1, { name: "z" }) → id 1 の name が "z"
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の要素は id: number を持つ型に限ります。
// 一致する項目はすべて更新します。元の配列もその中の値も変えません。
//
// 追加する関数も同じファイルから export します。
// revise<T extends { id: number }, K extends keyof T>(rows: readonly T[], key: K,
//   changes: readonly [number, T[K]][]): T[]
// 変更を順に適用し、各 ID に一致する要素の指定したキーだけを更新します。
// 新しい配列を返し、元のデータは変えません。
// 例 revise([{id:1,name:"星"},{id:2,name:"月"}],"name",[[1,"山"],[1,"海"],[3,"空"]]) →
//   [{id:1,name:"海"},{id:2,name:"月"}]
//
// 復習 問4、問7、問10、07章Q03問6、07章Q04問14

export function updateById() {}
