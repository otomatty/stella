// 問14 2つの数の平均を返す
//     例: average2(3, 8) → 5.5
// 戻り値には型注釈を付けてください。
export function average2(a: number, b: number): number {
  return (a + b) / 2;
}

export function boundedAverage(a: number, b: number): number {
  const x = Math.max(0, Math.min(a, 100));
  const y = Math.max(0, Math.min(b, 100));
  return Math.round(average2(x, y));
}
