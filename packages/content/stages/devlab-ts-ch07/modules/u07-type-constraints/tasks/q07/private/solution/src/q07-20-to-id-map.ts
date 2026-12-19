// 問20 id プロパティを持つものに限り、id をキーにした Record<number, T> を返す
//     例: toIdMap([{ id: 1, name: "a" }]) → { 1: { id: 1, name: "a" } }
// 型変数を使い、unknown で型を置き換えないでください。

export function toIdMap<T extends { id: number }>(items: readonly T[]): Record<number, T> {
  const result: Record<number, T> = {};
  for (const item of items) {
    result[item.id] = item;
  }
  return result;
}

export function updateIndex<T extends { id: number }, K extends keyof T>(
  items: readonly T[],
  edits: readonly { id: number; patch: Partial<Omit<T, "id">> }[],
  field: K,
): { entries: Record<number, T>; values: T[K][]; missing: number[] } {
  const entries = toIdMap(items);
  const values: T[K][] = [];
  const missing: number[] = [];
  for (const { id, patch } of edits) {
    const row = entries[id];
    if (row === undefined) {
      missing.push(id);
      continue;
    }
    const next = { ...row, ...patch, id: row.id };
    entries[id] = next;
    values.push(next[field]);
  }
  return { entries, values, missing };
}
