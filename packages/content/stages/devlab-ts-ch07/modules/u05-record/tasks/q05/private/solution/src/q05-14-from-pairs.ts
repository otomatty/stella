// 問14 [キー, 値] の配列から Record<string, number> を作る（同じキーは後の方）
//     例: fromPairs([["a", 1], ["b", 2]]) → { a: 1, b: 2 }
// 引数と戻り値に型注釈を付けます。

export function fromPairs(pairs: readonly [string, number][]): Record<string, number> {
  return Object.fromEntries(pairs);
}

export function readColumns(
  pairs: readonly [string, number][],
  keys: readonly string[],
): (number | null)[] {
  const row = fromPairs(pairs);
  const values: (number | null)[] = [];
  for (const key of keys) {
    values.push(Object.hasOwn(row, key) ? (row[key] ?? null) : null);
  }
  return values;
}
