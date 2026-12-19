// 問12 末尾の n 個の新しい配列。n が 0 以下なら空の配列
//     例: lastN([1, 2, 3], 2) → [2, 3]
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。
//
// 追加する関数も同じファイルから export します。
// recent<T>(items: readonly T[], accept: (x: T) => boolean, n: number): T[]
// 条件を満たした最後の n 件を lastN で選び、新しい順に返します。入力は古い順です。
// n が整数でなければ、判定を呼ぶ前に RangeError にします。
// 例　recent(Object.freeze([1,2,3,4,5,6]),n=>n%2===1,2) → [5,3]
//
// 復習　問5、問6、問9、07章Q06問12、07章Q07問15

export function lastN() {}
