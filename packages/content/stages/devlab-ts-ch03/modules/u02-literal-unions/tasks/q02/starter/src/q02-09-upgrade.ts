// 問9 1つ上のプランを返す
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `upgrade`
//
// 受け取ったプランの1つ上のプランを返します。
//
// | 受け取るプラン | 返すプラン |
// | --- | --- |
// | `"free"` | `"pro"` |
// | `"pro"` | `"enterprise"` |
// | `"enterprise"` | `"enterprise"` のまま |
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Plan` 型を使う
//
// **例**
//
// ```ts
// upgrade("free")
// → "pro"
// ```
//
// ## 2. `afterUpgrades`
//
// `upgrade` を `times` 回適用したあとのプランを返します。
//
// ```ts
// afterUpgrades(plan: Plan, times: number): Plan
// ```
//
// - `times` は0以上の整数です。
// - 最上位の `"enterprise"` に達したら、それ以上は変わりません。
//
// **例**
//
// ```ts
// afterUpgrades("free", 2)
// → "enterprise"
// ```
//
// 復習 問5、問8、01章Q07問5

export type Plan = "free" | "pro" | "enterprise";

export function upgrade() {}
