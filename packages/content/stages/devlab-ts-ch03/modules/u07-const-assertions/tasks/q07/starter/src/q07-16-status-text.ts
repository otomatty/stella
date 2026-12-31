// 問16 定数 STATUS_TEXT を { todo: "未着手", doing: "作業中", done: "完了" } として as const で宣言して export し、statusText を書く
//
// 関数を2つ作り、どちらも同じファイルから `export` します。
//
// ## 1. `statusText`
//
// ステータスに対応する表示名を `STATUS_TEXT` から返します。
//
// ```ts
// statusText(status: Status)
// ```
//
// **条件**
//
// - 定数 `STATUS_TEXT` の宣言に `as const` を付け、`export` する
// - 定義済みの `Status` 型を使う
// - 戻り値に型注釈を書かない。型は `"未着手" | "作業中" | "完了"` と推論されます
//
// **例**
//
// ```ts
// statusText("doing")
// → "作業中"
// ```
//
// ## 2. `taskLabels`
//
// 各行のステータスと題名を、表示用の文字列にして返します。
//
// ```ts
// taskLabels(rows: readonly { title: string; status: Status | null }[]): string[]
// ```
//
// | 行の内容 | 配列に入れる値 |
// | --- | --- |
// | 未分類（`status` が `null`）、または前後の空白を除くと `title` が空 | 入れない |
// | それ以外 | `"【状態の表示名】題名"` の形の文字列 |
//
// - 状態の表示名は `statusText` で求めます。
// - 題名の前後の空白は除いて表示します。
// - 残った行は入力順に並べます。
//
// **例**
//
// ```ts
// taskLabels([
//   { title: " 企画 ", status: "doing" },
//   { title: "試験", status: "done" },
// ])
// → ["【作業中】企画", "【完了】試験"]
// ```
//
// 復習 問7、問12、問15、03章Q02問17、03章Q03問11

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

// ここに STATUS_TEXT と関数 statusText を書く
