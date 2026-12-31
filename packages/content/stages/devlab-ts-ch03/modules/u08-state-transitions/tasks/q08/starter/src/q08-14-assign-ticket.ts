// 問14 open か assigned のチケットを、assignee の担当にする
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `assignTicket`
//
// 担当を割り当てたあとのチケットを返します。
//
// | チケットの状態 | 返す値 |
// | --- | --- |
// | `"open"` または `"assigned"` | 渡された `assignee` を担当者にした、新しい `"assigned"` のチケット |
// | `"closed"` | 受け取ったチケットをそのまま |
//
// - 元のオブジェクトは変更しません。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Ticket` 型を使う
// - `status` で状態を見分ける
//
// **例**
//
// ```ts
// assignTicket({ status: "open", title: "バグ" }, "山田")
// → { status: "assigned", title: "バグ", assignee: "山田" }
// ```
//
// ## 2. `assignOpen`
//
// 未対応のチケットだけに担当者を割り当て、全件を返します。
//
// ```ts
// assignOpen(tickets: readonly Ticket[], name: string): Ticket[]
// ```
//
// 1. `name` の前後の空白を除きます。空の文字列なら `Error` を投げます。
// 2. `"open"` のチケットだけに、空白を除いた名前で `assignTicket` を使います。
//
// - チケットの順番は変えません。
// - 元の配列は変更しません。
//
// **例**
//
// ```ts
// assignOpen(
//   [{ status: "open", title: "A" }, { status: "assigned", title: "B", assignee: "山" }],
//   " 海 ",
// )
// → [
//   { status: "assigned", title: "A", assignee: "海" },
//   { status: "assigned", title: "B", assignee: "山" },
// ]
// ```
//
// 復習 問3、問10、問12、03章Q03問4、03章Q04問5

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function assignTicket() {}
