// 問20 古い順に並べた新しい配列を返す（元の配列は変えない）
//     例: sortDates([4月3日, 4月1日]) → [4月1日, 4月3日]
// 引数と戻り値に型注釈を付けます。
// 配列の中の Date は変更しません。

export function sortDates(dates: Date[]): Date[] {
  return [...dates].sort((a, b) => a.getTime() - b.getTime());
}

export function attendance(
  events: readonly { user: string; at: Date }[],
  from: Date,
  until: Date,
): Map<string, string[]> {
  const groups = new Map<number, string[]>();
  for (const event of events) {
    const ms = event.at.getTime();
    if (ms >= from.getTime() && ms < until.getTime()) {
      const group = groups.get(ms) ?? [];
      group.push(event.user);
      groups.set(ms, group);
    }
  }
  const dates = sortDates([...groups.keys()].map((x) => new Date(x)));
  const out = new Map<string, string[]>();
  for (const d of dates) {
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const names = new Set(out.get(key));
    for (const name of groups.get(d.getTime()) ?? []) {
      names.add(name);
    }
    out.set(key, [...names]);
  }
  return out;
}
