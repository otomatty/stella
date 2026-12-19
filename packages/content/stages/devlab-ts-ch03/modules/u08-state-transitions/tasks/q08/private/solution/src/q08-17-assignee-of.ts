// 問17 assigned なら担当者の名前、それ以外は undefined を返す
//     例: assigneeOf({ status: "assigned", title: "バグ", assignee: "山田" }) → "山田"
// 引数と戻り値に型注釈を付ける。
// 定義済みの Ticket 型を使い、status で状態を見分ける。

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function assigneeOf(ticket: Ticket): string | undefined {
  return ticket.status === "assigned" ? ticket.assignee : undefined;
}

export function workload(tickets: readonly Ticket[]): {
  waiting: number;
  byPerson: { [name: string]: number };
} {
  let waiting = 0;
  const byPerson: { [key: string]: number } = {};
  for (const t of tickets) {
    if (t.status === "open") {
      waiting++;
    }
    const who = assigneeOf(t);
    if (who !== undefined) {
      byPerson[who] = (byPerson[who] ?? 0) + 1;
    }
  }
  return { waiting, byPerson };
}
