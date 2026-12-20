// 問8 月額料金を返す。free は 0、pro は 1000、enterprise は 5000
//     例: planPrice("pro") → 1000
// 引数と戻り値に型注釈を付ける。
// 定義済みの Plan 型を使う。
//
// 追加する関数も同じファイルから export します。
// planTotal(plan: Plan, months: number): number
// 利用月数は0以上の整数です。planPrice の月額に月数を掛け、
// 12か月以上は合計から10%引き（1円未満切り捨て）にします。
// 例 planTotal("pro",12) → 10800
//
// 復習 問4、問7、01章Q02問11

export type Plan = "free" | "pro" | "enterprise";

export function planPrice() {}
