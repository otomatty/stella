// 問11 Record<string, number> の値の合計
//     例: sumRecord({ a: 1, b: 2 }) → 3
// 引数と戻り値に型注釈を付けます。

export function sumRecord(record: Record<string, number>): number {
  let total = 0;
  for (const value of Object.values(record)) {
    total += value;
  }
  return total;
}

export function averages(data: readonly Record<string, number>[]): (number | undefined)[] {
  return data.map((table) => {
    const n = Object.keys(table).length;
    return n === 0 ? undefined : sumRecord(table) / n;
  });
}
