// 問20 item が含まれていれば除き、なければ末尾に足した新しい配列
//     例: toggleItem(["a", "b"], "a") → ["b"]
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にします。

export function toggleItem<T>(items: readonly T[], item: T): T[] {
  return items.includes(item) ? items.filter((x) => ![item].includes(x)) : [...items, item];
}

export function selectionHistory<T>(
  items: readonly T[],
  changes: readonly [T, boolean][],
  accept: (item: T) => boolean,
): { selected: T[]; history: T[][]; skipped: number[] } {
  let selected = [...items];
  const history: T[][] = [];
  const skipped: number[] = [];
  for (const [index, [item, enabled]] of changes.entries()) {
    if (!enabled || !accept(item)) {
      skipped.push(index);
      continue;
    }
    selected = toggleItem(selected, item);
    history.push([...selected]);
  }
  return { selected, history, skipped };
}

export type Change<T> = { item: T; enabled: boolean; note: string };
export const COUNTERS = { selected: 0, applied: 0, skipped: 0 };
export function selectionCounts<T>(
  items: readonly T[],
  changes: readonly (Pick<Change<T>, "item"> & Partial<Pick<Change<T>, "enabled">>)[],
  accept: (item: T) => boolean,
): Record<keyof typeof COUNTERS, number> {
  const history = selectionHistory(
    items,
    changes.map(({ item, enabled }) => [item, enabled ?? true]),
    accept,
  );
  return {
    selected: history.selected.length,
    applied: history.history.length,
    skipped: history.skipped.length,
  };
}
