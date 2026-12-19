// 問7 3乗した数を返す（** 演算子を使う）
//     例: cube(3) → 27
// 戻り値には型注釈を付けてください。
export function cube(n: number): number {
  return n ** 3;
}

export function cubeBatches(side: number, unit: number): number {
  return Math.ceil(cube(side) / unit);
}
