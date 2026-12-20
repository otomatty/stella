// 問12 a と b のどちらか一方にだけある要素の Set を返す（a にだけあるものを a の順に、
// その後に b にだけあるものを b の順に）
//     例: symmetricDifference(Set { 1, 2 }, Set { 2, 3 }) → Set { 1, 3 }
// 引数と戻り値に型注釈を付けます。
// 引数の Set は変更しません。
// 要素が Set にあるかは has() で調べます。
//
// 追加する関数も同じファイルから export します。
// changeList(before: Set<number>, after: Set<number>): { id: number; added: boolean }[]
// symmetricDifference を使って削除、追加の順に並べます。各グループはそれぞれの登録順です。
// 例 changeList(new Set([5,1,2]),new Set([4,2])) → [{id:5,added:false},{id:1,added:false},{id:4,added:true}]
// symmetricDifference は function で宣言し、関数内で Set の has を呼びます。
//
// 復習 問9、問10、問11、09章Q01問17

export function symmetricDifference() {}
