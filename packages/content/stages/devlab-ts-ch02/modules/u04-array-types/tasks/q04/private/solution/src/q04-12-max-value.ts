// 問12 最大値を返す。空の配列なら Error を投げる
//     例: maxValue([3, 9, 2]) → 9
// 引数と戻り値には型注釈を付けます。
export function maxValue(numbers: readonly number[]): number {
  if (numbers.length === 0) {
    throw new Error("空の配列です");
  }
  return Math.max(...numbers);
}

export function peak(values: readonly number[]): { max: number; count: number } {
  const max = maxValue(values);
  let count = 0;
  for (const value of values) {
    if (value === max) {
      count++;
    }
  }
  return { max, count };
}
