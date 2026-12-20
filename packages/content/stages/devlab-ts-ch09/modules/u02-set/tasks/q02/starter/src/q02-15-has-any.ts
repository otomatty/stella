// 問15 values の要素のどれか1つでも set にあれば true
//     例: hasAny(Set { "read" }, ["write", "read"]) → true
// 引数と戻り値に型注釈を付けます。
// 引数の配列は変更しません。
// 引数の Set は変更しません。
// 要素が Set にあるかは has() で調べます。
//
// 追加する関数も同じファイルから export します。
// matchingGroups(groups: ReadonlyMap<string, string[]>, selected: Set<string>, denied: Set<string>): string[]
// hasAny で、選択に1つ以上含まれ、禁止には1つも含まれないグループだけを登録順に選びます。
// 例 matchingGroups(new Map([["1",["x","!"]],["2",["x"]],["3",[]]]),new Set(["x"]),new Set(["!"])) → ["2"]
// hasAny は function で宣言し、関数内で Set の has を呼びます。
//
// 復習 問12、問13、問14、09章Q01問3

export function hasAny() {}
