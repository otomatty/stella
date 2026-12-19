// 問16 predicate が true の要素を除いた配列を返す
//     例: rejectNumbers([1, 2, 3], (n) => n === 2) → [1, 3]
// 引数と戻り値には型注釈を付けてください。
// コールバックの型は (n: number) => number のように書いてください。
// map、filter、find、some、every、reduce などは使わず、for-of や for で回してコールバックを直接呼んでください。

export function rejectNumbers(
  numbers: readonly number[],
  predicate: (n: number) => boolean,
): number[] {
  const result: number[] = [];
  for (const n of numbers) {
    if (!predicate(n)) {
      result.push(n);
    }
  }
  return result;
}

export function rejectAndMap(
  values: readonly number[],
  reject: (n: number) => boolean,
  transform: (n: number) => number,
): number[] {
  const out: number[] = [];
  for (const value of rejectNumbers(values, reject)) {
    out.push(transform(value));
  }
  return out;
}
