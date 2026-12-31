// 問11 状態を指定された回数だけ前に戻す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// 定数 STATUSES と Status 型は定義済み。
//
// 1. prevStatus
//   引数: status（Status）
//   戻り値: Status
//     status が先頭の "todo" → "todo"
//     それ以外 → STATUSES で status の1つ前にある状態
//   例: prevStatus("done") → "doing"
//
// 2. rewind
//   引数: status（Status）
//   引数: steps（number） ※ 戻す回数。0以上の整数
//   戻り値: Status
//     steps が0 → status をそのまま返す
//     それ以外 → steps 回戻った状態。先頭に達したらそこに留める
//   条件: 1つ戻るときは prevStatus を使う
//   例: rewind("done", 1) → "doing"
//   例: rewind("done", 3) → "todo"
//
// 復習 問3、問9、問10、03章Q02問9、03章Q03問3

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function prevStatus() {}
