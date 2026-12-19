// 問20 { user, time } の配列から、ユーザーごとのいちばん大きい time の Map を返す（キーは最初に出てきた順）
//     例: lastSeen([{ user: "a", time: 5 }, { user: "a", time: 3 }]) → Map { "a" => 5 }
// 引数と戻り値に型注釈を付けます。

export function lastSeen(events: readonly { user: string; time: number }[]): Map<string, number> {
  const result = new Map<string, number>();
  for (const event of events) {
    const current = result.get(event.user);
    if (current === undefined || event.time > current) {
      result.set(event.user, event.time);
    }
  }
  return result;
}

export function activity(
  events: readonly { user: string; time: number }[],
  since: number,
  limit: number,
): { user: string; last: number; visits: number }[] {
  const counts = new Map<string, number>();
  for (const { user, time } of events) {
    if (time >= since) {
      counts.set(user, (counts.get(user) ?? 0) + 1);
    }
  }
  const last = lastSeen(events);
  return [...last]
    .filter(([, time]) => time >= since)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([user, time]) => ({ user, last: time, visits: counts.get(user) ?? 0 }));
}
