// 問20 closed でないチケットの数を返す
//     例: countUnfinished([open, assigned, closed]) → 2
// 引数と戻り値に型注釈を付ける。
// 定義済みの Ticket 型を使い、status で状態を見分ける。

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function countUnfinished(tickets: readonly Ticket[]): number {
  return tickets.filter((ticket) => ticket.status !== "closed").length;
}

export function finishMine(
  rows: readonly Ticket[],
  me: string,
  resolution: string,
): { ok: true; tickets: Ticket[]; left: number } | { ok: false; error: "空欄" | "担当なし" } {
  const text = resolution.trim();
  if (text === "") {
    return { ok: false, error: "空欄" };
  }
  let changed = false;
  const tickets: Ticket[] = [];
  for (const t of rows) {
    if (t.status === "assigned" && t.assignee === me) {
      changed = true;
      tickets.push({ status: "closed", title: t.title, resolution: text });
    } else {
      tickets.push(t);
    }
  }
  if (!changed) {
    return { ok: false, error: "担当なし" };
  }
  return { ok: true, tickets, left: countUnfinished(tickets) };
}
