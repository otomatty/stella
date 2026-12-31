// 問7 平方根か、求められない理由を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// safeSqrt
//   引数: n（number）
//   戻り値: Result
//     n が負の数（負の小数も含む） → { ok: false, error: "負の数です" }
//     それ以外 → 平方根を value に入れた成功（0 や正の小数も計算する）
//   例: safeSqrt(0) → { ok: true, value: 0 }
//   例: safeSqrt(0.25) → { ok: true, value: 0.5 }
//
// 復習 問2、問6、01章Q04問8

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function safeSqrt() {}
