// 問12 x に fn を2回当てはめる（fn(fn(x))）
//     例: applyTwice((n) => n + 3, 1) → 7
// 引数と戻り値には型注釈を付けてください。
// コールバックの型は (n: number) => number のように書いてください。

export function applyTwice(fn: (n: number) => number, x: number): number {
  return fn(fn(x));
}

export function twiceEach(items: readonly number[], fn: (n: number) => number): number[] {
  const out: number[] = [];
  for (const n of items) {
    out.push(applyTwice(fn, n));
  }
  return out;
}
