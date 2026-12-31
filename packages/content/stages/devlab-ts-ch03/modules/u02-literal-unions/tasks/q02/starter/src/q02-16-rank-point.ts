// 問16 型 Rankを定義して export し、rankPoint を書く
//
// 型を1つ、関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Rank`
//
// 順位を表す型です。値は `"gold"`、`"silver"`、`"bronze"` のいずれかです。
//
// **条件**
//
// - `type` と `|` を使い、リテラル型のユニオンを定義する
//
// ## 2. `rankPoint`
//
// 順位に応じた点数を返します。
//
// ```ts
// rankPoint(rank: Rank): number
// ```
//
// | 順位 | 返す点数 |
// | --- | --- |
// | `"gold"` | `3` |
// | `"silver"` | `2` |
// | `"bronze"` | `1` |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// rankPoint("silver")
// → 2
// ```
//
// ## 3. `rankTotal`
//
// 欠場を除いた順位の点数を合計して返します。
//
// ```ts
// rankTotal(
//   results: readonly (Rank | "欠場")[],
//   options: { double?: boolean },
// ): number
// ```
//
// 1. `"欠場"` を除きます。
// 2. 残った順位を `rankPoint` で点数にして足します。
// 3. `double` が `true` のときだけ、合計を2倍にします。
//
// **例**
//
// ```ts
// rankTotal(["gold", "欠場", "bronze"], { double: true })
// → 8
// ```
//
// 復習 問8、問14、問15、02章Q04問1、03章Q01問17

// ここに型 Rank と関数 rankPoint を書く
