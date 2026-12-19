// 問19 ステータスの配列から、{ todo, doing, done } それぞれの数を数える
//     例: countByStatus(["todo", "done", "done"]) → { todo: 1, doing: 0, done: 2 }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Status 型を使う。

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function countByStatus(statuses: readonly Status[]): {
  todo: number;
  doing: number;
  done: number;
} {
  const counts = { todo: 0, doing: 0, done: 0 };
  for (const status of statuses) {
    counts[status]++;
  }
  return counts;
}

export function progress(
  items: readonly ({ ok: true; value: Status } | { ok: false; error: string })[],
): { completed: number; errors: string[] } {
  const statuses: Status[] = [];
  const errors: string[] = [];
  for (const item of items) {
    if (item.ok) {
      statuses.push(item.value);
    } else {
      errors.push(item.error);
    }
  }
  const { done } = countByStatus(statuses);
  const completed = statuses.length === 0 ? 0 : Math.round((done / statuses.length) * 100);
  return { completed, errors };
}
