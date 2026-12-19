// 問5 keyFn(要素) の数値の小さい順に並べた新しい配列（同じなら元の順）
//     例: sortByKey([{ n: 2 }, { n: 1 }], (x) => x.n) → [{ n: 1 }, { n: 2 }]
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。

export function sortByKey<T>(items: readonly T[], keyFn: (item: T) => number): T[] {
  return [...items].sort((a, b) => keyFn(a) - keyFn(b));
}

export function uniqueSorted<T>(
  items: readonly T[],
  key: (item: T) => string | number,
  rank: (item: T) => number,
): T[] {
  const seen: (string | number)[] = [];
  const out: T[] = [];
  for (const x of items) {
    const id = key(x);
    if (!seen.includes(id)) {
      seen.push(id);
      out.push(x);
    }
  }
  return sortByKey(out, rank);
}
