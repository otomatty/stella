export function verdict(taken: boolean, score: number) {
  if (!taken || score < 0 || score > 100) {
    return undefined;
  }
  return score >= 60;
}
