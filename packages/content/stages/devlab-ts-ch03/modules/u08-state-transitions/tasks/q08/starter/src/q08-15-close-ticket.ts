// 問15 open か assigned のチケットを、resolution を付けて closed にする。closed ならそのまま
//     例: closeTicket({ status: "open", title: "バグ" }, "修正済み") → { status: "closed",
//   title: "バグ", resolution: "修正済み" }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Ticket 型を使い、status で状態を見分ける。
// 状態を変えるときは、元のオブジェクトを変更せず、新しいオブジェクトを返す。
//
// 追加する関数も同じファイルから export します。
// tryClose(ticket: Ticket, resolution: string): { ok: true; ticket: Ticket } | { ok: false; error: string }
// 既に完了なら「完了済み」、それ以外で前後の空白を除いた解決内容が空なら「内容なし」の失敗にします。
// 成功時は整えた内容で closeTicket を使います。
// 例 tryClose({status:"assigned",title:"X",assignee:"海"}," 修正 ") → {ok:true,
//   ticket:{status:"closed",title:"X",resolution:"修正"}}
//
// 復習 問3、問11、問14、01章Q05問9、03章Q05問15

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function closeTicket() {}
