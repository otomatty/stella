// 問16 文字列か数値に限り、value が undefined なら fallback を返す
//     例: orDefault(undefined, 5) → 5
// 型変数を使い、unknown で型を置き換えないでください。
//
// 追加する関数も同じファイルから export します。
// fillMissing<T extends string | number>(values: readonly (T | undefined)[],
//   fallback: T): { values: T[]; updated: number[] }
// orDefault を使って undefined を補い、変更した位置を0始まりで返します。0と空文字は残します。
// 例 fillMissing([0,undefined,1,undefined],9) → {values:[0,9,1,9],updated:[1,3]}
//
// 復習 問6、問8、問13、07章Q01問8、07章Q03問16、07章Q06問18

export function orDefault() {}
