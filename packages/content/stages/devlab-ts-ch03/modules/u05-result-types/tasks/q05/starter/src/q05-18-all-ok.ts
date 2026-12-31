// 問18 全件成功か調べ、結果の一覧を状態ごとに分ける
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// 1. allOk
//   引数: results（readonly Result[]）
//   戻り値: boolean
//     すべての ok が true、または空の配列 → true
//     ok が false の要素がある → false
//   例: allOk([{ ok: true, value: 1 }, { ok: false, error: "x" }]) → false
//
// 2. batchStatus
//   引数: results（readonly Result[]）
//   戻り値: "空" | "完了" | "一部失敗" | "全件失敗"
//     results が空 → "空"
//     allOk が true → "完了"
//     成功が1件以上ある → "一部失敗"
//     それ以外 → "全件失敗"
//   条件: 上から順に確かめる。成功の値が 0 でも結果は成功として扱う
//   例: batchStatus([]) → "空"
//   例: batchStatus([{ ok: false, error: "" }]) → "全件失敗"
//
// 復習 問11、問13、問17、03章Q02問17、03章Q03問11

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function allOk() {}
