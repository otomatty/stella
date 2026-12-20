// 問20 順番と重複を無視して、a と b が同じ要素の集まりなら true
//     例: sameMembers(["a", "b", "a"], ["b", "a"]) → true
// 引数と戻り値に型注釈を付けます。
// 重複や要素の有無を調べるために Set を使います。
// 引数の配列は変更しません。
// 要素が Set にあるかは has() で調べます。
//
// 追加する関数も同じファイルから export します。
// teamChanges(before: ReadonlyMap<string, string[]>, after: ReadonlyMap<string, string[]>): Map<string,
//   { added: string[]; removed: string[] }>
// 両方の表のチーム名を before の順、次に新しい順で調べ、sameMembers で変化なしのチームは除きます。
// 未登録は空とします。追加は after の順、削除は before の順で重複を除き、元の表は変えません。
// sameMembers は function で宣言し、関数内で Set の has を呼びます。
//
// 復習 問12、問14、問17、07章Q08問15、09章Q01問19

export function sameMembers() {}
