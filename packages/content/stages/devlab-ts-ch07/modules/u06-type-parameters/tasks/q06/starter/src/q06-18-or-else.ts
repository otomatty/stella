// 問18 型 Maybe<T>（T | null）を定義して export し、orElse(value, fallback) で null なら fallback を返す
//     例: orElse(null, 5) → 5
// 型変数を unknown で置き換えないでください。
// T 自体に undefined が含まれるときは undefined も有効な値です。代替値に置き換えるのは null だけです。
//
// 追加する関数も同じファイルから export します。
// restore<T>(items: readonly Maybe<T>[], fallback: T): { values: T[]; replaced: number[] }
// orElse を使って各要素を復元し、null だった位置を0始まりで記録します。
// 例　restore([0,null,2],9) → {values:[0,9,2],replaced:[1]}
//
// 復習　問8、問9、問17、03章Q03問3、07章Q03問18
// ここに型 Maybe と関数 orElse を書く
