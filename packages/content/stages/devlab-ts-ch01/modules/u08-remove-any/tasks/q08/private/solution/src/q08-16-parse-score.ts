export function parseScore(raw: string): number {
  const text = raw.trim();
  const score = Number(text);
  if (text === "" || !Number.isFinite(score) || score < 0 || score > 100) {
    throw new Error("点数が不正です");
  }
  return score;
}
