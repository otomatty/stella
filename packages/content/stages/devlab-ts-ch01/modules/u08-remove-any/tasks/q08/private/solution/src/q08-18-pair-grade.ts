export function pairGrade(first: string, second: string): "A" | "B" | "C" | "無効" {
  const a = Number(first);
  const b = Number(second);
  if (
    first.trim() === "" ||
    second.trim() === "" ||
    !Number.isFinite(a) ||
    !Number.isFinite(b) ||
    a < 0 ||
    a > 100 ||
    b < 0 ||
    b > 100
  ) {
    return "無効";
  }
  const n = Math.round((a + b) / 2);
  if (n >= 80) {
    return "A";
  }
  return n >= 60 ? "B" : "C";
}
