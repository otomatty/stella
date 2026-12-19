// 問20 x に f を当てはめ、その結果に g を当てはめる（g(f(x))）
//     例: composeTwo((n) => n + 1, (n) => n * 10, 2) → 30
// 引数と戻り値には型注釈を付けてください。
// コールバックの型は (n: number) => number のように書いてください。

export function composeTwo(f: (n: number) => number, g: (n: number) => number, x: number): number {
  return g(f(x));
}

export function transformBatches(
  {
    first,
    second,
    min = 0,
  }: { first: (n: number) => number; second: (n: number) => number; min?: number },
  ...batches: (readonly number[])[]
): number[] {
  const result: number[] = [];
  for (const row of batches) {
    for (const n of row) {
      const value = composeTwo(first, second, n);
      if (value >= min) {
        result.push(value);
      }
    }
  }
  return result;
}
