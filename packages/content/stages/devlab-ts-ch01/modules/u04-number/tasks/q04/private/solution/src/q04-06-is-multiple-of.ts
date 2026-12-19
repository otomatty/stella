// 問6 n が base の倍数なら true を返す
//     例: isMultipleOf(12, 4) → true
// 戻り値には型注釈を付けてください。
export function isMultipleOf(n: number, base: number): boolean {
  return n % base === 0;
}

export function boxesNeeded(n: number, size: number): number {
  const full = Math.floor(n / size);
  return isMultipleOf(n, size) ? full : full + 1;
}
