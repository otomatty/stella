// 問16 value が最後に出てくる番号。なければ -1
//     例: lastIndexOfValue(["a", "b", "a"], "a") → 2
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にします。

export function lastIndexOfValue<T>(items: readonly T[], value: T): number {
  return items.lastIndexOf(value);
}

export function afterLast<T>(
  items: readonly T[],
  target: T,
): { index: number; tail: T[] } | undefined {
  const index = lastIndexOfValue(items, target);
  return index < 0 ? undefined : { index, tail: items.slice(index + 1) };
}
