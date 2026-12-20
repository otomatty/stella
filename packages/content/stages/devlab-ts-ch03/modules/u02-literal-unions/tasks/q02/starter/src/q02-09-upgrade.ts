// 問9 1つ上のプランを返す。free → pro → enterprise。enterprise はそのまま
//     例: upgrade("free") → "pro"
// 引数と戻り値に型注釈を付ける。
// 定義済みの Plan 型を使う。
//
// 追加する関数も同じファイルから export します。
// afterUpgrades(plan: Plan, times: number): Plan
// 0以上の整数 times 回だけ upgrade を適用し、最後のプランを返します。最上位に達したらそれ以上は変わりません。
// 例 afterUpgrades("free",2) → "enterprise"
//
// 復習 問5、問8、01章Q07問5

export type Plan = "free" | "pro" | "enterprise";

export function upgrade() {}
