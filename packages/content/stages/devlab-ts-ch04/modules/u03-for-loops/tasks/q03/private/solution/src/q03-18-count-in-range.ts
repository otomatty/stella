// 問18 min 以上 max 以下の要素の数を返す
//     例: countInRange([1, 5, 10, 15], 5, 10) → 2
// 引数と戻り値に型注釈を付けます。
// for 文か for-of 文で回します。map や filter などでループを置き換えないでください。
export function countInRange(numbers: readonly number[], min: number, max: number): number {
  let count = 0;
  for (const n of numbers) {
    if (n >= min && n <= max) {
      count++;
    }
  }
  return count;
}

export function histogram(
  values: readonly number[],
  ranges: readonly [number, number][],
): number[] {
  const out: number[] = [];
  for (const [a, b] of ranges) {
    const min = a <= b ? a : b;
    const max = a <= b ? b : a;
    out.push(countInRange(values, min, max));
  }
  return out;
}
