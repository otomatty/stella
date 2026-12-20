// 問18 同じ id のユーザーは最初の1人だけを残した配列を返す
//     例: uniqueById([{ id: 1, name: "山田" }, { id: 1, name: "山田2" }]) → [{ id: 1, name: "山田" }]
// 引数と戻り値に型注釈を付けます。
// 重複や要素の有無を調べるために Set を使います。
// 引数の配列は変更しません。
// 定義済みの User 型を使います。
//
// 追加する関数も同じファイルから export します。
// aliases(users: User[]): Map<number, string[]>
// uniqueById で得た ID の初出順に、同じ ID が使った名前を初出順に重複なく残します。
// 元の配列と要素は変更しません。
// uniqueById は function で宣言し、関数内で new Set を使います。
//
// 復習 問6、問16、問17、07章Q08問4、09章Q01問19

export type User = { id: number; name: string };

export function uniqueById() {}
