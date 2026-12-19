export function winner(left: string, a: string, right: string, b: string): string {
  const x = left.trim();
  const y = right.trim();
  const t = Number(a);
  const u = Number(b);
  if (
    x === "" ||
    y === "" ||
    x.toLowerCase() === y.toLowerCase() ||
    !Number.isFinite(t) ||
    !Number.isFinite(u) ||
    t <= 0 ||
    u <= 0
  ) {
    return "無効";
  }
  if (t === u) {
    return "引き分け";
  }
  return t < u ? x : y;
}
