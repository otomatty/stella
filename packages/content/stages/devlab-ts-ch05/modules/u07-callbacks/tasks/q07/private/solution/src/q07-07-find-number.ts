// 問7 predicate が true になる最初の要素。なければ undefined
//     例: findNumber([1, 5, 8], (n) => n > 4) → 5
// 引数と戻り値には型注釈を付けてください。
// コールバックの型は (n: number) => number のように書いてください。
// map、filter、find、some、every、reduce などは使わず、for-of や for で回してコールバックを直接呼んでください。

export function findNumber(
  numbers: readonly number[],
  predicate: (n: number) => boolean,
): number | undefined {
  for (const n of numbers) {
    if (predicate(n)) {
      return n;
    }
  }
  return undefined;
}

export function firstOr(
  numbers: readonly number[],
  predicate: (n: number) => boolean,
  fallback: number,
): number {
  return findNumber(numbers, predicate) ?? fallback;
}
