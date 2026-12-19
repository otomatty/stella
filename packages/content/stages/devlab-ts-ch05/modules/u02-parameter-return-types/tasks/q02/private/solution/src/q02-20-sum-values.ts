// 問20 オブジェクトの値の合計を返す
//     例: sumValues({ a: 1, b: 2 }) → 3
// 引数と戻り値には型注釈を付けてください。

export function sumValues(values: { [key: string]: number }): number {
  let total = 0;
  for (const value of Object.values(values)) {
    total += value;
  }
  return total;
}

export function updateTotals(
  totals: { [key: string]: number },
  entries: readonly [string, number][],
  log: string[],
): number {
  for (const [key, n] of entries) {
    if (!Number.isFinite(n) || n <= 0) {
      log.push(`除外: ${key}`);
      continue;
    }
    const current = Object.hasOwn(totals, key) ? (totals[key] ?? 0) : 0;
    totals[key] = current + n;
  }
  const total = sumValues(totals);
  log.push(`合計: ${total}`);
  return total;
}
