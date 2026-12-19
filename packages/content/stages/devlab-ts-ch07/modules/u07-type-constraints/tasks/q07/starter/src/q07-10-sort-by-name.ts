// 問10 name プロパティを持つものに限り、name の辞書順に並べた新しい配列を返す（localeCompare を使う）
//     例: sortByName([{ name: "b" }, { name: "a" }]) → [{ name: "a" }, { name: "b" }]
// 型変数を使い、unknown で型を置き換えないでください。
//
// 追加する関数も同じファイルから export します。
// 名前の並べ方を差し替えられるようにします。関数 sortByName の型を typeof で取り出し、
// NameSorter という型として export してください。
// sortedValues<T extends { name: string }, K extends keyof T>(items: readonly T[], key: K,
//   sort: NameSorter = sortByName): T[K][]
// sortedValues を function で宣言し、sort で並べ替えた後に key の値だけを列として返します。
// sort を省略したら名前の昇順、同名なら入力順です。指定したらその関数の返した順を保ちます。
// 例　sortedValues(Object.freeze([{name:"B",id:2},{name:"A",id:3},{name:"A",id:1}]),"id") → [3,1,2]
//
// 復習　問1、問4、07章Q01問13、07章Q02問15、07章Q06問10

export function sortByName() {}
