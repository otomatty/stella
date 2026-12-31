// 問14 型 Limitを定義して export し、isWithinLimit を書く
//
// 型を1つ、関数を2つ作り、どれも同じファイルから export します。
//
// ## 1. `Limit`
//
// 数値か `"無制限"` を表す型を定義します。
//
// ## 2. `isWithinLimit`
//
// 値が上限を超えていないかを真偽値で返します。
//
// ```ts
// isWithinLimit(value: number, limit: Limit): boolean
// ```
//
// | 上限 `limit` | 返す値 |
// | --- | --- |
// | `"無制限"` | 常に `true` |
// | 数値 | `value` が `limit` 以下なら `true`、それ以外は `false` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - `"無制限"` と `===` で比較して、場合を分ける
//
// **例**
//
// ```ts
// isWithinLimit(5, 3)
// → false
// ```
//
// ## 3. `withinCount`
//
// `0` 以上で `isWithinLimit` が `true` になる値の数を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// withinCount(values: readonly number[], limit: Limit): number
// ```
//
// - `"無制限"` でも負の数は数に入れません。
//
// **例**
//
// ```ts
// withinCount([-1, 0, 1, 2], 1)
// → 2
// ```
//
// `-1` は負の数、`2` は上限を超える数なので、`0` と `1` を数えます。
//
// 復習 問5、問10、問13、01章Q06問18、02章Q04問7

// ここに型 Limit と関数 isWithinLimit を書く
