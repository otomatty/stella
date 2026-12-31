// 問18 2つとも null でなければ true
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `bothPresent`
//
// 2つの値がどちらも `null` でなければ `true`、それ以外は `false` を返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 値があるかは `=== null` または `!== null` で確かめる
//
// **例**
//
// ```ts
// bothPresent("a", null)
// → false
// ```
//
// ## 2. `contactStatus`
//
// メールと電話の組ごとに、設定の状態を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// contactStatus(rows: readonly [string | null, string | null][]): ("両方" | "片方" | "なし")[]
// ```
//
// | メールと電話 | 返す値 |
// | --- | --- |
// | `bothPresent` が `true` | `"両方"` |
// | 両方が `null` | `"なし"` |
// | それ以外 | `"片方"` |
//
// - 空の文字列も設定済みとして扱います。
//
// **例**
//
// ```ts
// contactStatus([[null, null], ["a", null], ["", ""], [null, "03"]])
// → ["なし", "片方", "両方", "片方"]
// ```
//
// 復習 問8、問12、問17、02章Q06問17、03章Q02問17

export function bothPresent() {}
