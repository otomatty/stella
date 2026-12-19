// 問20 fn の値がいちばん小さい要素。同じなら先の方。空なら undefined
//     例: minBy(["abc", "a", "b"], (s) => s.length) → "a"
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。

export function minBy<T>(items: readonly T[], fn: (item: T) => number): T | undefined {
  let best: T | undefined;
  let bestValue: number | undefined;
  for (const item of items) {
    const value = fn(item);
    if (bestValue === undefined || value < bestValue) {
      best = item;
      bestValue = value;
    }
  }
  return best;
}

export type Ranked<T> = { item: T; score: number; index: number };
export function bestRows<T>(
  items: readonly T[],
  key: (x: T) => string | number,
  score: (x: T) => number,
  options: Partial<{ min: number; limit: number }>,
): Pick<Ranked<T>, "item" | "score">[] {
  const seen: (string | number)[] = [];
  const rows: Ranked<T>[] = [];
  for (const [index, item] of items.entries()) {
    const id = key(item);
    if (seen.includes(id)) {
      continue;
    }
    seen.push(id);
    const n = score(item);
    if (options.min === undefined || n >= options.min) {
      rows.push({ item, score: n, index });
    }
  }
  const out: Pick<Ranked<T>, "item" | "score">[] = [];
  while (rows.length > 0 && out.length < (options.limit ?? items.length)) {
    const best = minBy(rows, (r) => r.score);
    if (best === undefined) {
      break;
    }
    rows.splice(rows.indexOf(best), 1);
    out.push({ item: best.item, score: best.score });
  }
  return out;
}
