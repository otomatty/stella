// 問19 fn(要素) の合計
//     例: sumOf([{ p: 100 }, { p: 50 }], (x) => x.p) → 150
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。

export function sumOf<T>(items: readonly T[], fn: (item: T) => number): number {
  let total = 0;
  for (const item of items) {
    total += fn(item);
  }
  return total;
}

export function groupTotals<T>(
  items: readonly T[],
  key: (x: T) => string,
  amount: (x: T) => number,
  include: (x: T) => boolean,
): { key: string; total: number; count: number }[] {
  const groups: { key: string; items: T[] }[] = [];
  for (const item of items) {
    if (!include(item)) {
      continue;
    }
    const k = key(item);
    const g = groups.find((x) => x.key === k);
    if (g === undefined) {
      groups.push({ key: k, items: [item] });
    } else {
      g.items.push(item);
    }
  }
  return groups.map((g) => ({ key: g.key, total: sumOf(g.items, amount), count: g.items.length }));
}
