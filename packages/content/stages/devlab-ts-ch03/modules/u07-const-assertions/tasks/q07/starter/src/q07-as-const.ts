// 問題
//
// タスクのステータスを扱います。定数を整え、関数を3つ作って同じファイルから `export` します。
//
// ## 1. `STATUSES`
//
// **条件**
//
// - 定数 `STATUSES` に `as const` を付ける
// - その下の `Status` 型の定義は書き換えない。型の書き方は07章で扱います
//
// `as const` を付けると、`Status` は `"todo" | "doing" | "done"` になります。
//
// ## 2. `nextStatus`
//
// `STATUSES` の並びで、`status` の1つ先のステータスを返します。
//
// | `status` | 返す値 |
// | --- | --- |
// | 最後の `"done"` | `"done"` |
// | それ以外 | 1つ先のステータス |
//
// **条件**
//
// - `STATUSES` と `indexOf` を使う
// - `"todo"` などのステータスの文字列を関数の中に直接書かない
//
// ## 3. `STATUS_LABELS`
//
// ステータスごとの表示名を定数に入れます。
//
// | ステータス | 表示名 |
// | --- | --- |
// | `todo` | `"未着手"` |
// | `doing` | `"作業中"` |
// | `done` | `"完了"` |
//
// **条件**
//
// - 定数の宣言に `as const` を付け、`export` する
//
// ## 4. `labelOf`
//
// `status` に対応する表示名を `STATUS_LABELS` から返します。
//
// **条件**
//
// - 戻り値に型注釈を書かない
// - `as const` によって、戻り値がどんな型に推論されるかを確かめる
//
// ## 5. `advance`
//
// 処理後の全行の表示と、今回初めて完了した行の番号を返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// advance(
//   rows: readonly ({ id: number } & { status: Status; locked?: boolean })[],
// ): { labels: string[]; newlyDone: number[] }
// ```
//
// | 行の状態 | 次のステータス |
// | --- | --- |
// | ロックされている（`locked` が `true`） | そのまま |
// | それ以外 | `nextStatus` で1段階進めたステータス |
//
// - `labels` には全行の表示を並べます。
// - 表示は `"#番号 表示名"` の形にします。`#` を付けた番号と、`labelOf` で求めた表示名を、半角スペース1つでつなぎます。
// - `newlyDone` には、今回初めて `"done"` になった行の `id` だけを並べます。
// - 元の配列は変えません。
//
// **例**
//
// ```ts
// advance([
//   { id: 1, status: "todo" },
//   { id: 2, status: "doing" },
//   { id: 3, status: "done" },
// ])
// → { labels: ["#1 作業中", "#2 完了", "#3 完了"], newlyDone: [2] }
// ```
//
// 復習 問11、問16、問20、03章Q02問17、03章Q04問16、03章Q05問12、03章Q06問15

export const STATUSES = ["todo", "doing", "done"];
export type Status = (typeof STATUSES)[number];

export function nextStatus() {}

// ここに STATUS_LABELS を宣言する

export function labelOf() {}
