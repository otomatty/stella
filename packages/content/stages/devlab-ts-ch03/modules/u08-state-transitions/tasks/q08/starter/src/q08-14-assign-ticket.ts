// 問14 open か assigned のチケットを、assignee の担当にする（assigned にする）。closed ならそのまま
//     例: assignTicket({ status: "open", title: "バグ" }, "山田") → { status: "assigned",
//   title: "バグ", assignee: "山田" }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Ticket 型を使い、status で状態を見分ける。
// 状態を変えるときは、元のオブジェクトを変更せず、新しいオブジェクトを返す。
// すでに closed のときは、引数のオブジェクト自体を返してください。
//
// 追加する関数も同じファイルから export します。
// assignOpen(tickets: readonly Ticket[], name: string): Ticket[]
// 前後の空白を除いた名前が空なら Error。open のものだけ assignTicket で割り当て、元の配列を変更せず、
// すべてのチケットを同じ順序で返します。
// 例　assignOpen([{status:"open",title:"A"},{status:"assigned",title:"B",assignee:"山"}]," 海 ") →
//   [{status:"assigned",title:"A",assignee:"海"},{status:"assigned",title:"B",assignee:"山"}]
//
// 復習　問3、問10、問12、03章Q03問4、03章Q04問5

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function assignTicket() {}
