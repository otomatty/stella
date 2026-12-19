// 問10 value を min 以上 max 以下に収める
//     例: clampValue(15, 0, 10) → 10
// 引数と戻り値には型注釈を付けてください。

export function clampValue(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function clampInPlace(values: number[], min: number, max: number): void {
  for (const [i, n] of values.entries()) {
    values[i] = clampValue(n, min, max);
  }
}
