// 問19 closed でなければ true
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `canEdit`
//
// チケットを編集できるかを返します。
//
// | チケットの状態 | 返す値 |
// | --- | --- |
// | `"closed"` | `false` |
// | それ以外 | `true` |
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
// canEdit({ status: "open", title: "バグ" })
// → true
// ```
//
// ## 2. `renameTicket`
//
// チケットの題名を変える操作の結果を返します。
//
// ```ts
// renameTicket(
//   ticket: Ticket,
//   title: string,
// ): { ok: true; value: Ticket } | { ok: false; error: string }
// ```
//
// 1. `canEdit` が `false` なら `{ ok: false, error: "編集不可" }` を返します。
// 2. `title` の前後の空白を除きます。空の文字列なら `{ ok: false, error: "題名なし" }` を返します。
// 3. `ok` を `true` にし、題名だけを変えたコピーを `value` に入れて返します。
//
// - 担当者など、題名以外の値はコピーに残します。
//
// **例**
//
// ```ts
// renameTicket({ status: "assigned", title: "旧", assignee: "A" }, " 新 ")
// → { ok: true, value: { status: "assigned", title: "新", assignee: "A" } }
// ```
//
// 復習 問14、問15、問16、03章Q05問17、03章Q06問18

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function canEdit() {}
