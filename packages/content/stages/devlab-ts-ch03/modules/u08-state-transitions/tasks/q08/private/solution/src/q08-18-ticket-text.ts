// 問18 「[未対応] タイトル」「[担当: 山田] タイトル」「[完了: 修正済み] タイトル」を返す
//     例: ticketText({ status: "open", title: "バグ" }) → "[未対応] バグ"
// 引数と戻り値に型注釈を付ける。
// 定義済みの Ticket 型を使い、status で状態を見分ける。

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export const TICKET_LABELS = { open: "未対応", assigned: "担当", closed: "完了" } as const;
export function ticketText(ticket: Ticket): string {
  switch (ticket.status) {
    case "open":
      return `[${TICKET_LABELS.open}] ${ticket.title}`;
    case "assigned":
      return `[${TICKET_LABELS.assigned}: ${ticket.assignee}] ${ticket.title}`;
    case "closed":
      return `[${TICKET_LABELS.closed}: ${ticket.resolution}] ${ticket.title}`;
  }
}

export function myWork(rows: readonly (Ticket & { id: number | string })[], me: string): string[] {
  const seen: string[] = [];
  const out: string[] = [];
  for (const t of rows) {
    const id = String(t.id);
    if (
      (t.status === "open" || (t.status === "assigned" && t.assignee === me)) &&
      !seen.includes(id)
    ) {
      seen.push(id);
      out.push(ticketText(t));
    }
  }
  return out;
}
