// 問14 values の要素がすべて set にあれば true
//     例: hasAll(Set { "read", "write" }, ["read"]) → true
// 引数と戻り値に型注釈を付けます。
// 引数の配列は変更しません。
// 引数の Set は変更しません。
// 要素が Set にあるかは has() で調べます。
//
// 追加する関数も同じファイルから export します。
// unmet(groups: ReadonlyMap<string, string[]>, selected: Set<string>): Map<string, string[]>
// hasAll を使い、条件を満たさないグループに限って不足した名前だけを初出順で1度ずつ記録します。
// hasAll は function で宣言し、関数内で Set の has を呼びます。
//
// 復習 問10、問11、問13、09章Q01問3

export function hasAll() {}
