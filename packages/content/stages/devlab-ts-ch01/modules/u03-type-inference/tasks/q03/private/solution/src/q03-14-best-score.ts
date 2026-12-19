export function bestScore(a: number, b: number) {
  const first = a >= 0 && a <= 100;
  const second = b >= 0 && b <= 100;
  if (!first) {
    return second ? b : undefined;
  }
  return second && b > a ? b : a;
}
