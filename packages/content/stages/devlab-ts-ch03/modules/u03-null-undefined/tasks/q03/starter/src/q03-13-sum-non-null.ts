// 問13 null を飛ばして合計する
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `sumNonNull`
//
// `null` を飛ばして、残りの数値の合計を返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 値があるかは `=== null` または `!== null` で確かめる
//
// **例**
//
// ```ts
// sumNonNull([1, null, 2])
// → 3
// ```
//
// ## 2. `meanPresent`
//
// `null` でない値の平均を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// meanPresent(values: readonly (number | null)[]): number | null
// ```
//
// - `sumNonNull` の合計を、`null` でない要素の数で割ります。
// - `0` も1件として数えます。
// - `null` でない要素が1件もなければ `null` を返します。
//
// **例**
//
// ```ts
// meanPresent([0, null, 5])
// → 2.5
// ```
//
// 復習 問10、問11、問12、02章Q04問14、03章Q01問20

export function sumNonNull() {}
