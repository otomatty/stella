// 問17 keys のプロパティがすべて undefined でなければ true。keys は readonly (keyof T)[]
//     例: hasAllKeys({ a: 1, b: undefined }, ["a"]) → true
// 型変数を使い、unknown で型を置き換えないでください。
// obj の型は T extends object でオブジェクトに限ります。

export function hasAllKeys<T extends object>(obj: T, keys: readonly (keyof T)[]): boolean {
  return keys.every((key) => obj[key] !== undefined);
}

export function requiredRows<T extends object, K extends keyof T>(
  rows: readonly T[],
  keys: readonly K[],
): { valid: T[]; errors: { index: number; keys: K[] }[] } {
  const valid: T[] = [];
  const errors: { index: number; keys: K[] }[] = [];
  for (const [index, row] of rows.entries()) {
    if (hasAllKeys(row, keys)) {
      valid.push(row);
    } else {
      errors.push({ index, keys: keys.filter((k) => row[k] === undefined) });
    }
  }
  return { valid, errors };
}
