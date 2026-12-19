export function speedKmh(meters: number, seconds: number): number | undefined {
  if (!Number.isFinite(meters) || !Number.isFinite(seconds) || meters < 0 || seconds <= 0) {
    return undefined;
  }
  return Math.round((meters * 36) / seconds) / 10;
}
