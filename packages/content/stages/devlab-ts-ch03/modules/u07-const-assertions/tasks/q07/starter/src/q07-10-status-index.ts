// 問10 状態の位置を調べ、状態の配列をその位置で並べる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// 定数 STATUSES と Status 型は定義済み。
//
// 1. statusIndex
//   引数: status（Status）
//   戻り値: number
//     STATUSES の中で status がある位置（0から数える）
//   例: statusIndex("done") → 2
//
// 2. byStatus
//   引数: items（readonly Status[]）
//   戻り値: [number, Status][]
//     [位置, 状態] の組を、位置の小さい順に並べた配列
//     空の配列なら []
//   条件:
//     - 位置は statusIndex で求める
//     - 同じ状態が複数あってもすべて残す
//     - 元の配列は変更しない
//   例:
//     items: ["done", "todo", "doing", "todo"]
//     結果: [[0, "todo"], [0, "todo"], [1, "doing"], [2, "done"]]
//
// 復習 問3、問9、02章Q06問20、03章Q02問17

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function statusIndex() {}
