// 問19 closed でなければ true
//     例: canEdit({ status: "open", title: "バグ" }) → true
// 引数と戻り値に型注釈を付ける。
// 定義済みの Ticket 型を使い、status で状態を見分ける。
//
// 追加する関数も同じファイルから export します。
// renameTicket(ticket: Ticket, title: string): {ok: true; value: Ticket} | {ok: false; error: string}
// canEdit が false なら「編集不可」。次に前後の空白を除いた題名が空なら「題名なし」。
// ほかは担当者などを保って題名だけを更新したコピーで成功します。
// 例　renameTicket({status:"assigned",title:"旧",assignee:"A"}," 新 ") → {ok:true,
//   value:{status:"assigned",title:"新",assignee:"A"}}
//
// 復習　問14、問15、問16、03章Q05問17、03章Q06問18

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function canEdit() {}
