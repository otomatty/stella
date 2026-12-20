// 問18 「[未対応] タイトル」「[担当: 山田] タイトル」「[完了: 修正済み] タイトル」を返す
//     例: ticketText({ status: "open", title: "バグ" }) → "[未対応] バグ"
// 引数と戻り値に型注釈を付ける。
// 定義済みの Ticket 型を使い、status で状態を見分ける。
//
// 追加する関数も同じファイルから export します。
// myWork(rows: readonly (Ticket & { id: number | string })[], me: string): string[]
// 未対応または自分に割り当てられた行だけを選びます。ID を文字列にして重複を除き、
// 最初に選ばれた行の ticketText を入力順に並べます。
// 例 myWork([{id:1,status:"assigned",title:"A",assignee:"山"},{id:"1",status:"open",title:"B"},{id:1,
//   status:"open",title:"C"}],"海") → ["[未対応] B"]
// 03章Q07のように表示名の表 TICKET_LABELS を { open: "未対応", assigned: "担当",
// closed: "完了" } として as const で宣言し、export します。ticketText ではこの表を使います。
//
// 復習 問5、問14、問17、03章Q01問18、03章Q02問20、03章Q06問11、03章Q07問16

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function ticketText() {}
