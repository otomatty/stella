// 問11 Record<string, T> のすべての値に fn を当てはめた Record<string, U>（型変数を2つ使う）
//     例: mapValues({ a: 1, b: 2 }, (n) => String(n)) → { a: "1", b: "2" }
// 型変数を unknown で置き換えないでください。

export function mapValues<T, U>(record: Record<string, T>, fn: (value: T) => U): Record<string, U> {
  return Object.fromEntries(Object.entries(record).map(([key, v]) => [key, fn(v)]));
}

export function eachGroup<T, U>(
  record: Record<string, T[]>,
  fn: (row: T) => U,
): Record<string, ReturnType<typeof fn>[]> {
  return mapValues(record, (rows) => rows.map((row) => fn(row)));
}
