// 問8 定数 ENTRY を ["key", 1] として宣言する
//
// 定数に加えて関数を1つ作り、同じファイルから `export` します。
//
// `ENTRY` の型は `readonly ["key", 1]` です。
//
// `recordOf` は、件数を入れたオブジェクトを返します。
//
// ```ts
// recordOf(count: number | undefined): { key: number }
// ```
//
// | `count` | プロパティに入れる値 |
// | --- | --- |
// | 数値 | その数値 |
// | `undefined` | `ENTRY` の2番目の値 |
//
// - `ENTRY` の先頭の値をプロパティ名にします。
//
// **条件**
//
// - 定数の宣言に `as const` を付ける
// - `ENTRY` を分割代入で取り出す
//
// **例**
//
// ```ts
// recordOf(undefined)
// → { key: 1 }
// ```
//
// 復習 問1、問7、02章Q06問17、02章Q08問3

// ここに ENTRY を宣言する
