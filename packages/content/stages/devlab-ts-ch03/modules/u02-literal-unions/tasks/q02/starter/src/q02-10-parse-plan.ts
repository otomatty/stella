// 問10 プラン名を読み取り、1段上のプランを求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Plan 型は定義済み。
//
// 1. parsePlan
//   引数: text（string）
//   戻り値: Plan | undefined
//     小文字にした text が "free"、"pro"、"enterprise" のどれか → その値
//     それ以外 → undefined
//   例: parsePlan("Pro") → "pro"
//
// 2. nextPlan
//   引数: text（string）
//   戻り値: Plan | "不明"
//     "free" と読める → "pro"
//     "pro" か "enterprise" と読める → "enterprise"
//     読めない → "不明"
//   条件: text の前後の空白を除いてから parsePlan に渡す
//   例: nextPlan(" Free ") → "pro"
//   例: nextPlan("paid") → "不明"
//
// 復習 問2、問9、01章Q05問9、03章Q01問15

export type Plan = "free" | "pro" | "enterprise";

export function parsePlan() {}
