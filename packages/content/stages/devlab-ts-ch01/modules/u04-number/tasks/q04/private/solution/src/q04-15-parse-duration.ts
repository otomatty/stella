export function parseDuration(minutes: string, seconds: number): number {
  const m = Number.parseInt(minutes, 10);
  if (Number.isNaN(m) || m < 0 || seconds < 0 || seconds >= 60) {
    throw new Error("時間が不正です");
  }
  return m * 60 + seconds;
}
