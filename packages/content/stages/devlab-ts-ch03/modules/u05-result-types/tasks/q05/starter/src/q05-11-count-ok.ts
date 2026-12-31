// 問11 成功の件数と割合を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// 1. countOk
//   引数: results（readonly Result[]）
//   戻り値: number
//     ok が true の件数。成功がなければ 0
//   例: countOk([]) → 0
//
// 2. successRate
//   引数: results（readonly Result[]）
//   戻り値: number | null
//     results が空 → null
//     1件以上ある → 成功の割合を百分率にして整数に四捨五入した値
//   条件: 成功の件数は countOk で求める。失敗だけなら 0
//   例:
//     results: [{ ok: true, value: 0 }, { ok: false, error: "x" }, { ok: true, value: 1 }]
//     結果: 67
//
// 復習 問2、問3、問10、02章Q04問14、03章Q03問13

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function countOk() {}
