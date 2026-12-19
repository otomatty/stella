// 問19 keyFn(要素) が返すキーごとの数。キーの型は文字列に限る（K extends string）。戻り値は Partial<Record<K, number>>
//     例: countByKey(["apple", "avocado", "banana"], (w) => w.slice(0, 1)) → { a: 2, b: 1 }
// 型変数を unknown で置き換えないでください。

export function countByKey<T, K extends string>(
  items: readonly T[],
  keyFn: (item: T) => K,
): Partial<Record<K, number>> {
  const counts: Partial<Record<K, number>> = {};
  for (const item of items) {
    const key = keyFn(item);
    const old = Object.hasOwn(counts, key) ? (counts[key] ?? 0) : 0;
    Object.defineProperty(counts, key, {
      value: old + 1,
      enumerable: true,
      writable: true,
      configurable: true,
    });
  }
  return counts;
}

export function countChosen<T, K extends string>(
  rows: readonly T[],
  allowed: readonly K[],
  classify: (row: T) => K,
): { key: K; count: number }[] {
  const counts = countByKey(rows, classify);
  const seen: K[] = [];
  const result: { key: K; count: number }[] = [];
  for (const key of allowed) {
    if (!seen.includes(key)) {
      seen.push(key);
      result.push({ key, count: Object.hasOwn(counts, key) ? (counts[key] ?? 0) : 0 });
    }
  }
  return result;
}
