// 問16 closed のチケットを open に戻す。それ以外はそのまま
//     例: reopen({ status: "closed", title: "バグ", resolution: "修正" }) → { status: "open", title: "バグ" }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Ticket 型を使い、status で状態を見分ける。
// 状態を変えるときは、元のオブジェクトを変更せず、新しいオブジェクトを返す。
//
// 追加する関数も同じファイルから export します。
// reassign(ticket: Ticket, assignee: string | null): Ticket
// 完了済みの場合は reopen で再開します。新しい担当者が null ならそこまで、
// それ以外ならどの状態からでも指定された担当者の assigned にします。古い resolution は残しません。
// 入力は変更しません。
// 例　reassign({status:"closed",title:"X",resolution:"済"},"海") → {status:"assigned",title:"X",assignee:"海"}
//
// 復習　問3、問14、問15、03章Q03問11、03章Q04問5

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function reopen() {}
