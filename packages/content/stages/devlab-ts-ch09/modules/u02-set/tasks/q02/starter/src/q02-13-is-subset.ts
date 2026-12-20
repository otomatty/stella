// 問13 a の要素がすべて b にあれば true（a が空なら true）
//     例: isSubset(Set { 1, 2 }, Set { 1, 2, 3 }) → true
// 引数と戻り値に型注釈を付けます。
// 引数の Set は変更しません。
// 要素が Set にあるかは has() で調べます。
//
// 追加する関数も同じファイルから export します。
// allowedGroups(groups: ReadonlyMap<string, Set<number>>, ids: Set<number>): string[]
// 各グループで必要な ID がすべて ids にあれば、isSubset を使ってグループ名を Map の登録順で返します。
// 例 allowedGroups(new Map<string,Set<number>>([["b",new Set([1,3])],["a",new Set()],["c",
//   new Set([3])]]),new Set([3])) → ["a","c"]
// isSubset は function で宣言し、関数内で Set の has を呼びます。
//
// 復習 問10、問11、問12、09章Q01問3

export function isSubset() {}
