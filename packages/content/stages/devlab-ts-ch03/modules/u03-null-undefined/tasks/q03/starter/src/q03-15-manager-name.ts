// 問15 { manager: { name } | null } の manager の name を返す
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `managerName`
//
// チームの担当者 `manager` の名前を返します。`manager` が `null` なら `"未定"` を返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 値がない場合は `?.` と `??` で扱う
//
// **例**
//
// ```ts
// managerName({ manager: null })
// → "未定"
// ```
//
// ## 2. `managerList`
//
// 担当者が決まっているチームの、担当者の名前を1つの文字列にして返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// managerList(teams: readonly { manager: { name: string } | null }[]): string
// ```
//
// - `manager` が `null` のチームだけを除きます。
// - 名前は `managerName` で取り出し、順に「、」でつなぎます。
// - 担当者の実際の名前が「未定」のチームは除きません。
//
// **例**
//
// ```ts
// managerList([
//   { manager: null },
//   { manager: { name: "未定" } },
//   { manager: { name: "空" } },
// ])
// → "未定、空"
// ```
//
// 復習 問7、問11、問14、02章Q02問19、02章Q04問11

export function managerName() {}
