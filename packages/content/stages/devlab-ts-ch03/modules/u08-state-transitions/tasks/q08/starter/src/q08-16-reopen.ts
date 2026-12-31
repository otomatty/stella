// 問16 closed のチケットを open に戻す
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `reopen`
//
// | チケットの状態 | 返す値 |
// | --- | --- |
// | 完了（`"closed"`） | 元の題名を持つ、新しい `"open"` のチケット |
// | 未対応（`"open"`）または担当あり（`"assigned"`） | 受け取ったチケットをそのまま |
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
// reopen({ status: "closed", title: "バグ", resolution: "修正" })
// → { status: "open", title: "バグ" }
// ```
//
// ## 2. `reassign`
//
// 再開や担当の割り当てをしたあとのチケットを返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// reassign(ticket: Ticket, assignee: string | null): Ticket
// ```
//
// 1. 完了済みのチケットは `reopen` で再開します。
// 2. `assignee` が `null` なら、そこまでのチケットを返します。
// 3. それ以外なら、どの状態からでも指定された人が担当する `"assigned"` のチケットを返します。
//
// - 古い解決内容 `resolution` は残しません。
// - 入力は変更しません。
//
// **例**
//
// ```ts
// reassign({ status: "closed", title: "X", resolution: "済" }, "海")
// → { status: "assigned", title: "X", assignee: "海" }
// ```
//
// 復習 問3、問14、問15、03章Q03問11、03章Q04問5

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function reopen() {}
