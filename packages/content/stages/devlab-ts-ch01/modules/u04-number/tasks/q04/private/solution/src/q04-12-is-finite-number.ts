// 問12 NaN でも Infinity でもない数なら true を返す
//     例: isFiniteNumber(1.5) → true
// 戻り値には型注釈を付けてください。
// Number.isFinite が使えます。
export function isFiniteNumber(n: number): boolean {
  return Number.isFinite(n);
}

export function usableRoot(n: number): number | undefined {
  return isFiniteNumber(n) && n >= 0 ? Math.sqrt(n) : undefined;
}
