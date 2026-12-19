// 問8 配列の配列を1つの配列にする
//     例: flattenOnce([[1], [2, 3]]) → [1, 2, 3]
// 型変数を使い、unknown で型を置き換えないでください。
// 外側と内側の配列をどちらも readonly にし、元の配列は変更しません。
//
// 追加する関数も同じファイルから export します。
// flattenUnique<T>(groups: readonly (readonly T[])[]): T[]
// flattenOnce で1段だけ広げ、先に現れた要素だけを元の順で残します。重複は includes と同じ基準で判定します。
// 例　flattenUnique([[2,0],[2],[],[0,4]]) → [2,0,4]
//
// 復習　問3、問4、05章Q05問18、07章Q06問9

export function flattenOnce() {}
