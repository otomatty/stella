export function resultLine(name: string, score: number) {
  const label = score >= 60 ? "合格" : "不合格";
  return `${name} ${label}`;
}
