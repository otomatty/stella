// 問17 先頭から、predicate が true のあいだの要素を飛ばし、残りを返す
//     例: dropWhile([1, 2, 5, 1], (n) => n < 3) → [5, 1]
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。
// undefined も判定します。最初の false の後は判定を呼びません。
//
// 追加する関数も同じファイルから export します。
// trimEdges<T>(items: readonly T[], skip: (item: T) => boolean): T[]
// dropWhile を両端で使い、先頭と末尾で条件を満たし続ける部分だけを取り除きます。
// 途中の一致はそのまま残し、元を変えません。
// 例 trimEdges(Object.freeze([0,1,0,2,0]),x=>x===0) → [1,0,2]
//
// 復習 問6、問12、問16、07章Q06問18、07章Q07問17

export function dropWhile() {}
