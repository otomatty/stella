// 問9 null と undefined を除いた配列。戻り値の型からも null と undefined が消える
//     例: compact([1, null, 2, undefined]) → [1, 2]
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly (T | null | undefined)[] にし、元の配列は変更しません。
// compact の戻り値には NonNullable<T>[] を指定し、型変数に null や undefined が含まれる場合も取り除きます。NonNullable<T> は T からその2つだけを除く型です。
//
// 追加する関数も同じファイルから export します。
// compactGroups<T>(groups: readonly (readonly (T | null | undefined)[])[]): NonNullable<T>[][]
// 各配列に compact を使い、空になった組だけ除きます。0 や false の組は残します。
// 例 compactGroups([[null,0],[undefined],[1,null,2]]) → [[0],[1,2]]
//
// 復習 問7、問8、05章Q09問4、07章Q06問18

export function compact() {}
