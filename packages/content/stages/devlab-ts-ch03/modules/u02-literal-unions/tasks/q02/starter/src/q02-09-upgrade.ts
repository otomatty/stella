// 問9 指定回数だけプランを上げる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Plan 型は定義済み。
//
// 1. upgrade
//   引数: plan（Plan）
//   戻り値: Plan
//     plan が "free" → "pro"
//     plan が "pro" → "enterprise"
//     plan が "enterprise" → そのまま
//   例: upgrade("free") → "pro"
//
// 2. afterUpgrades
//   引数: plan（Plan）
//   引数: times（number）※ プランを上げる回数。0以上の整数
//   戻り値: Plan
//     times が 0 → 元の plan
//     それ以外 → upgrade を times 回適用したあとのプラン
//   条件: 最上位の "enterprise" に達したら、それ以降も同じプラン
//   例: afterUpgrades("free", 0) → "free"
//   例: afterUpgrades("enterprise", 4) → "enterprise"
//
// 復習 問5、問8、01章Q07問5

export type Plan = "free" | "pro" | "enterprise";

export function upgrade() {}
