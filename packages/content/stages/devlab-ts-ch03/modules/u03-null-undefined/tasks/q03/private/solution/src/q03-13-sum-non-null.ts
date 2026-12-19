// 問13 null を飛ばして合計する
//     例: sumNonNull([1, null, 2]) → 3
// 引数と戻り値に型注釈を付ける。
// === null または !== null で、値があるかを確かめる。

export function sumNonNull(values: readonly (number | null)[]): number {
  let total = 0;
  for (const value of values) {
    if (value !== null) {
      total += value;
    }
  }
  return total;
}

export function meanPresent(values: readonly (number | null)[]): number | null {
  const count = values.filter((n) => n !== null).length;
  return count === 0 ? null : sumNonNull(values) / count;
}
