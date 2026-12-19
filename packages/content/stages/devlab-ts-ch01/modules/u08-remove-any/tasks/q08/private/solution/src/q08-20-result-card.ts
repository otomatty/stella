export function grade(score: number): "A" | "B" | "C" {
  if (score >= 80) {
    return "A";
  }
  return score >= 60 ? "B" : "C";
}
export function resultCard(name: string, a: number, b: number): string {
  const student = name.trim();
  if (
    student === "" ||
    !Number.isFinite(a) ||
    !Number.isFinite(b) ||
    a < 0 ||
    a > 100 ||
    b < 0 ||
    b > 100
  ) {
    return "入力エラー";
  }
  const score = Math.round((a + b) / 2);
  return `${student}：${score}点（${grade(score)}）`;
}
