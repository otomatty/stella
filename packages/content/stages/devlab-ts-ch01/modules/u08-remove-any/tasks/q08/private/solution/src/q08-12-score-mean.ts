export function scoreMean(a: number, b: number, c: number): number {
  const x = Math.max(0, Math.min(100, a));
  const y = Math.max(0, Math.min(100, b));
  const z = Math.max(0, Math.min(100, c));
  const total = x + y + z;
  return Math.round(total / 3);
}
