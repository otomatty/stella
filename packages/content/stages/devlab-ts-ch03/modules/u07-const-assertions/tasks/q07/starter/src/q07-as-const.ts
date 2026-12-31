// 問題
// 定数を1つ直し、定数を1つ、関数を3つ書く。すべて export する。
// 定数 STATUSES と Status 型は定義済み。
// タスクの状態を進め、表示名と今回完了したタスクの番号を求める。
//
// 1. 定数 STATUSES
//   値: ["todo", "doing", "done"]
//   型: readonly ["todo", "doing", "done"]
//   条件:
//     - 雛形の宣言に as const を付ける
//     - Status 型の宣言は書き換えない
//   補足: Status は "todo" | "doing" | "done" になる。型の書き方は07章で扱う
//
// 2. nextStatus
//   引数: status（Status）
//   戻り値: Status
//     status が最後の "done" → "done" のまま
//     それ以外 → STATUSES で status の1つ先にある状態
//   条件:
//     - STATUSES と indexOf で位置を調べる
//     - 関数の中に "todo" などの状態名を直接書かない
//   例: nextStatus("todo") → "doing"
//   例: nextStatus("done") → "done"
//
// 3. 定数 STATUS_LABELS
//   値: { todo: "未着手", doing: "作業中", done: "完了" }
//   型: { readonly todo: "未着手"; readonly doing: "作業中"; readonly done: "完了" }
//   条件: 宣言に as const を付ける
//
// 4. labelOf
//   引数: status（Status）
//   戻り値: 型注釈は書かない。"未着手" | "作業中" | "完了" に推論される
//     STATUS_LABELS で status に対応する表示名
//   条件: as const によって推論された戻り値の型を確かめる
//   例: labelOf("todo") → "未着手"
//
// 5. advance
//   引数: rows（readonly ({ id: number } & { status: Status; locked?: boolean })[]）
//   戻り値: { labels: string[]; newlyDone: number[] }
//     labels → 全行を "#番号 表示名" の形にした配列
//     newlyDone → 今回 "done" に変わった行だけの id の配列
//   条件:
//     - locked が true の行は状態をそのまま使う。それ以外は nextStatus で進める
//     - 表示名には labelOf を使い、番号との間は半角スペース1つ
//     - どちらの配列も入力順で並べる。rows が空なら両方とも []
//     - 元の配列は変更しない
//   例:
//     rows: [
//       { id: 0, status: "doing", locked: true },
//       { id: 1, status: "todo" },
//       { id: 2, status: "doing" },
//       { id: 3, status: "done" },
//     ]
//     結果: { labels: ["#0 作業中", "#1 作業中", "#2 完了", "#3 完了"], newlyDone: [2] }
//   （図は Web の問題ページにあります）
//
// 復習 問11、問16、問20、03章Q02問17、03章Q04問16、03章Q05問12、03章Q06問15

export const STATUSES = ["todo", "doing", "done"];
export type Status = (typeof STATUSES)[number];

export function nextStatus() {}

// ここに STATUS_LABELS を宣言する

export function labelOf() {}
