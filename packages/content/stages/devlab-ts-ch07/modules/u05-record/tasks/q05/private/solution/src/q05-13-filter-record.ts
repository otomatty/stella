// 問13 値が min 以上のものだけを残した、新しい Record<string, number> を返す
//     例: filterRecord({ a: 1, b: 5 }, 3) → { b: 5 }
// 引数と戻り値に型注釈を付けます。

export function filterRecord(record: Record<string, number>, min: number): Record<string, number> {
  return Object.fromEntries(Object.entries(record).filter(([, v]) => v >= min));
}

export function sumAbove(tables: readonly Record<string, number>[], min: number): number {
  let total = 0;
  for (const table of tables) {
    for (const n of Object.values(filterRecord(table, min))) {
      total += n;
    }
  }
  return total;
}
