// 問13 最初に出てくる負の数を返す。見つかったらループを抜ける。なければ undefined
//     例: firstNegative([3, -1, -5]) → -1
// 引数と戻り値に型注釈を付けます。
// for 文か for-of 文で回します。map や filter などでループを置き換えないでください。
export function firstNegative(numbers: readonly number[]): number | undefined {
  for (const n of numbers) {
    if (n < 0) {
      return n;
    }
  }
  return undefined;
}

export function negativeRows(
  rows: readonly (readonly number[])[],
): { row: number; value: number }[] {
  const result: { row: number; value: number }[] = [];
  let row = 0;
  for (const values of rows) {
    row++;
    const value = firstNegative(values);
    if (value !== undefined) {
      result.push({ row, value });
    }
  }
  return result;
}
