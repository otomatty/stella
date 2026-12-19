// 問14 id が一致する要素だけを patch（Partial<T>）で上書きした新しい配列
//     例: updateById(rows, 1, { name: "z" }) → id 1 の name が "z"
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の要素は id: number を持つ型に限ります。

export function updateById<T extends { id: number }>(
  items: readonly T[],
  id: number,
  patch: Partial<T>,
): T[] {
  return items.map((item) => (item.id === id ? { ...item, ...patch } : item));
}

export function revise<T extends { id: number }, K extends keyof T>(
  rows: readonly T[],
  key: K,
  changes: readonly [number, T[K]][],
): T[] {
  let result = [...rows];
  for (const [id, value] of changes) {
    result = result.map((row) => (row.id === id ? { ...row, [key]: value } : row));
  }
  return result;
}
