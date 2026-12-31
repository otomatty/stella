// 問19 状態別の件数と、成功した項目のうち完了した割合を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Status 型は定義済み。
//
// 1. countByStatus
//   引数: statuses（readonly Status[]）
//   戻り値: { todo: number; doing: number; done: number }
//     todo → "todo" の件数
//     doing → "doing" の件数
//     done → "done" の件数
//     配列が空なら、どの件数も0
//   例: countByStatus(["todo", "done", "done"]) → { todo: 1, doing: 0, done: 2 }
//
// 2. progress
//   引数: items（readonly ({ ok: true; value: Status } | { ok: false; error: string })[]）
//   戻り値: { completed: number; errors: string[] }
//     completed → 成功のうち "done" の百分率を四捨五入した整数。成功がなければ0
//     errors → 失敗のメッセージを入力順に並べた配列。失敗がなければ []
//   条件: 成功の状態だけを countByStatus に渡す
//   例:
//     items: [
//       { ok: true, value: "done" },
//       { ok: false, error: "e" },
//       { ok: true, value: "doing" },
//       { ok: true, value: "done" },
//     ]
//     結果: { completed: 67, errors: ["e"] }
//   （図は Web の問題ページにあります）
//
// 復習 問13、問15、問16、03章Q03問13、03章Q04問16、03章Q05問11

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function countByStatus() {}
