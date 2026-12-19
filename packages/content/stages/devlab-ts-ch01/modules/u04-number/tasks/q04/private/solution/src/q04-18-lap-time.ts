export function lapTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    throw new Error("秒数が不正です");
  }
  const ticks = Math.round(seconds * 10);
  return `${Math.floor(ticks / 600)}分${((ticks % 600) / 10).toFixed(1)}秒`;
}
