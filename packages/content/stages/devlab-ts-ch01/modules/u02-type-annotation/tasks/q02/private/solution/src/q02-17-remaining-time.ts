export function remainingTime(limit: number, used: number): string {
  const seconds = limit - used;
  if (seconds <= 0) {
    return "終了";
  }
  return `${Math.floor(seconds / 60)}分${String(seconds % 60).padStart(2, "0")}秒`;
}
