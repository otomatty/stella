export function doubleScore(score: number) {
  return score < 0 || score > 50 ? 0 : score * 2;
}
