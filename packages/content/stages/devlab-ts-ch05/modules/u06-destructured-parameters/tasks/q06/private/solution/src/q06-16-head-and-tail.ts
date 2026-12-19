// 問16 配列を [head, ...tail] で受け取り、{ head, tail } を返す
//     例: headAndTail([1, 2, 3]) → { head: 1, tail: [2, 3] }
// 引数と戻り値には型注釈を付けてください。

export function headAndTail([head, ...tail]: readonly number[]): {
  head: number | undefined;
  tail: number[];
} {
  return { head, tail };
}

export function sumTails(...rows: (readonly number[])[]): number[] {
  const sums: number[] = [];
  for (const row of rows) {
    const { tail } = headAndTail(row);
    let sum = 0;
    for (const n of tail) {
      sum += n;
    }
    sums.push(sum);
  }
  return sums;
}
