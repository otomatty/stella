// 問15 状態の一覧をコピーし、未使用の状態を取り出す
// 関数を2つ書く。どちらも export し、戻り値に型注釈を付ける。
// 定数 STATUSES と Status 型は定義済み。
//
// 1. allStatuses
//   引数: なし
//   戻り値: Status[]
//     STATUSES と同じ順で、書き換えられる配列
//   条件: 呼び出すたびに新しい配列を作る
//   例: allStatuses() → ["todo", "doing", "done"]
//
// 2. unusedStatuses
//   引数: used（readonly Status[]） ※ 使用済みの状態
//   戻り値: Status[]
//     未使用の状態を元の定数の順で並べた配列
//     全種類が使用済み → []
//     使用済みの状態がない → 全種類
//   条件: allStatuses の結果から used にある状態を除く
//   例: unusedStatuses(["doing", "doing"]) → ["todo", "done"]
//
// 復習 問10、問11、問14、02章Q05問13、03章Q02問17

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function allStatuses() {}
