// 問18 [a, b] の合計を返す
//     例: sumPair([3, 4]) → 7
// 引数と戻り値には型注釈を付けます。
// タプルの要素は配列の分割代入で取り出せます。
export function sumPair([a, b]: [number, number]): number {
  return a + b;
}

export function pairAverages(rows: readonly [number, number][]): [number, number] {
  const means = rows.map((row) => sumPair(row) / 2);
  if (means.length === 0) {
    return [0, 0];
  }
  return [means.filter((n) => n >= 60).length, Math.max(...means)];
}
