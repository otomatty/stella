// 問16 タスクの状態を日本語にし、題名と一緒に表示する
// 定数を1つ、関数を2つ書く。すべて export する。
// Status 型は定義済み。
//
// 1. 定数 STATUS_TEXT
//   値: { todo: "未着手", doing: "作業中", done: "完了" }
//   条件: 宣言に as const を付ける
//
// 2. statusText
//   引数: status（Status）
//   戻り値: 型注釈は書かない。"未着手" | "作業中" | "完了" に推論される
//     STATUS_TEXT で status に対応する表示名
//   例: statusText("doing") → "作業中"
//
// 3. taskLabels
//   引数: rows（readonly { title: string; status: Status | null }[]）
//   戻り値: string[]
//     "【作業中】企画" の形の文字列を入力順で並べた配列
//     表示できる行がなければ []
//   条件:
//     - status が null の行は除く
//     - 題名の前後の空白を除き、空になった行は除く
//     - 状態の表示名には statusText を使う
//   例:
//     rows: [{ title: " 企画 ", status: "doing" }, { title: "試験", status: "done" }]
//     結果: ["【作業中】企画", "【完了】試験"]
//
// 復習 問7、問12、問15、03章Q02問17、03章Q03問11

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

// ここから下に書く
