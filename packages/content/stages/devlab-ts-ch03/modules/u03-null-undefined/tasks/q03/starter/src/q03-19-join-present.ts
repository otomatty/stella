// 問19 null でないものだけを半角スペースでつなぐ
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `joinPresent`
//
// 2つの値のうち、`null` でないものだけを半角スペースでつないで返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 値があるかは `=== null` または `!== null` で確かめる
//
// **例**
//
// ```ts
// joinPresent("山田", null)
// → "山田"
// ```
//
// ## 2. `uniqueNames`
//
// 姓と名の一覧から、重複のない名前の一覧を作って返します。
//
// ```ts
// uniqueNames(rows: readonly { first: string | null; last: string | null }[]): string[]
// ```
//
// 1. `joinPresent` に姓（`last`）、名（`first`）の順で渡してつなぎます。
// 2. 結果の前後の空白を除きます。
// 3. 空欄と、2回目以降の同じ名前を除きます。
//
// - 残った名前の順番は変えません。
//
// **例**
//
// ```ts
// uniqueNames([
//   { last: "山", first: "空" },
//   { last: null, first: "山 空" },
//   { last: "星", first: null },
// ])
// → ["山 空", "星"]
// ```
//
// 復習 問11、問16、問18、02章Q01問12、02章Q05問14

export function joinPresent() {}
