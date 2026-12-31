// 問15 open か assigned のチケットを、resolution を付けて closed にする
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `closeTicket`
//
// 完了の操作をしたあとのチケットを返します。
//
// | チケットの状態 | 返す値 |
// | --- | --- |
// | `"open"` または `"assigned"` | 解決内容 `resolution` を付けた、新しい `"closed"` のチケット |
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
// closeTicket({ status: "open", title: "バグ" }, "修正済み")
// → { status: "closed", title: "バグ", resolution: "修正済み" }
// ```
//
// ## 2. `tryClose`
//
// チケットを完了にできるかを確かめ、操作の結果を返します。
//
// ```ts
// tryClose(
//   ticket: Ticket,
//   resolution: string,
// ): { ok: true; ticket: Ticket } | { ok: false; error: string }
// ```
//
// 1. すでに完了していれば `{ ok: false, error: "完了済み" }` を返します。
// 2. `resolution` の前後の空白を除きます。空の文字列なら `{ ok: false, error: "内容なし" }` を返します。
// 3. 空白を除いた解決内容で `closeTicket` を使います。`ok` を `true` にし、その結果を `ticket` に入れて返します。
//
// **例**
//
// ```ts
// tryClose({ status: "assigned", title: "X", assignee: "海" }, " 修正 ")
// → { ok: true, ticket: { status: "closed", title: "X", resolution: "修正" } }
// ```
//
// 復習 問3、問11、問14、01章Q05問9、03章Q05問15

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function closeTicket() {}
