// 問12 末尾の n 個の新しい配列。n が 0 以下なら空の配列
//     例: lastN([1, 2, 3], 2) → [2, 3]
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。

export function lastN<T>(items: readonly T[], n: number): T[] {
  return n <= 0 ? [] : items.slice(-n);
}

export function recent<T>(items: readonly T[], accept: (x: T) => boolean, n: number): T[] {
  if (!Number.isInteger(n)) {
    throw new RangeError("整数が必要です");
  }
  return lastN(
    items.filter((x) => accept(x)),
    n,
  ).reverse();
}
