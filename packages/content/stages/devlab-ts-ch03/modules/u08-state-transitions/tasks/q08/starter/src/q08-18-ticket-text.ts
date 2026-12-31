// 問18 チケットの表示名を定義し担当一覧を作る
//
// 関数を2つと表示名の表を作り、すべて同じファイルから export します。
//
// ## 1. `TICKET_LABELS`
//
// | チケットの状態 | 表示名 |
// | --- | --- |
// | `open` | `"未対応"` |
// | `assigned` | `"担当"` |
// | `closed` | `"完了"` |
//
// **条件**
//
// - 03章Q07のように、表示名の表を `as const` で宣言する
//
// ## 2. `ticketText`
//
// チケットの状態と題名をまとめた文字列を返します。
//
// | チケットの状態 | 返す文字列の形 |
// | --- | --- |
// | `"open"` | `"[未対応] タイトル"` |
// | `"assigned"` | `"[担当: 山田] タイトル"` |
// | `"closed"` | `"[完了: 修正済み] タイトル"` |
//
// - `]` と題名は半角スペースでつなぎます。
// - `:` のあとに半角スペースを入れ、担当者名か解決内容を続けます。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Ticket` 型を使う
// - `status` で状態を見分ける
// - 表示名には `TICKET_LABELS` を使う
//
// **例**
//
// ```ts
// ticketText({ status: "open", title: "バグ" })
// → "[未対応] バグ"
// ```
//
// ## 3. `myWork`
//
// 未対応の行と自分の担当の行を選び、表示する文字列の一覧を返します。
//
// ```ts
// myWork(rows: readonly (Ticket & { id: number | string })[], me: string): string[]
// ```
//
// 1. 未対応の行と、`me` に割り当てられた行だけを選びます。
// 2. 選んだ行の ID を文字列にして比べます。同じ ID では、選んだ中で最初の行だけを残します。
// 3. 残った行の `ticketText` を入力順に並べます。
//
// **例**
//
// ```ts
// myWork(
//   [
//     { id: 1, status: "assigned", title: "A", assignee: "山" },
//     { id: "1", status: "open", title: "B" },
//     { id: 1, status: "open", title: "C" },
//   ],
//   "海",
// )
// → ["[未対応] B"]
// ```
//
// 復習 問5、問14、問17、03章Q01問18、03章Q02問20、03章Q06問11、03章Q07問16

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function ticketText() {}
