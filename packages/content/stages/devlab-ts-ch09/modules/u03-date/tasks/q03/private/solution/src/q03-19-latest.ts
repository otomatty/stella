// 問19 いちばん新しい（後の）Date を返す。空なら undefined
//     例: latest([4月1日, 4月3日, 4月2日]) → 4月3日
// 引数と戻り値に型注釈を付けます。
// 配列の中の Date は変更しません。
// 引数の配列は変更しません。

export function latest(dates: Date[]): Date | undefined {
  let result: Date | undefined;
  for (const date of dates) {
    if (result === undefined || date.getTime() > result.getTime()) {
      result = date;
    }
  }
  return result;
}

export function lastVisit(
  events: readonly { user: string; at: Date }[],
  blocked: ReadonlySet<string>,
): Map<string, Date> {
  const groups = new Map<string, Date[]>();
  for (const e of events) {
    if (blocked.has(e.user) || Number.isNaN(e.at.getTime())) {
      continue;
    }
    const group = groups.get(e.user) ?? [];
    group.push(e.at);
    groups.set(e.user, group);
  }
  const result = new Map<string, Date>();
  for (const [name, dates] of groups) {
    const d = latest(dates);
    if (d !== undefined) {
      result.set(name, new Date(d.getTime()));
    }
  }
  return result;
}
