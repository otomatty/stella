// 問18 predicate が true の最後の要素。なければ undefined（後ろから for 文で探す）
//     例: findLastItem([1, 4, 6, 7], (n) => n % 2 === 0) → 6
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。

export function findLastItem<T>(
  items: readonly T[],
  predicate: (item: T) => boolean,
): T | undefined {
  for (const item of [...items].reverse()) {
    if (predicate(item)) {
      return item;
    }
  }
  return undefined;
}

export function lastFields<T, K extends keyof T>(
  groups: readonly (readonly T[])[],
  key: K,
  accept: (value: T[K]) => boolean,
): (T[K] | undefined)[] {
  return groups.map((g) => {
    const row = findLastItem(g, (x) => accept(x[key]));
    if (row === undefined || row === null) {
      return undefined;
    }
    return row[key];
  });
}
