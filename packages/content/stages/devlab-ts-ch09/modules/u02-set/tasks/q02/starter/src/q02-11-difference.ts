// 問11 a にあって b にない要素の Set を返す（a の順）
//     例: difference(Set { 1, 2, 3 }, Set { 2 }) → Set { 1, 3 }
// 引数と戻り値に型注釈を付けます。
// 引数の Set は変更しません。
// 要素が Set にあるかは has() で調べます。
//
// 追加する関数も同じファイルから export します。
// removedIds(before: Set<number>, after: Set<number>, names: ReadonlyMap<number, string>): string[]
// difference で外れた ID を求め、元の順で名前を並べます。名前が未登録の ID だけを除きます。
// 例 removedIds(new Set([3,1,2,0]),new Set([1]),new Map([[0,""],[3,"山"]])) → ["山",""]
// difference は function で宣言し、関数内で Set の has を呼びます。
//
// 復習 問8、問9、問10、09章Q01問17

export function difference() {}
