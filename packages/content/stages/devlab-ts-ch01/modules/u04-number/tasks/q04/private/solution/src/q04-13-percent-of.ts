// 問13 part が total の何パーセントかを、整数に四捨五入して返す
//     例: percentOf(1, 3) → 33
// 戻り値には型注釈を付けてください。
// Math.round が使えます。
export function percentOf(part: number, total: number): number {
  return Math.round((part / total) * 100);
}

export function progress(part: number, total: number): string {
  if (!Number.isFinite(part) || !Number.isFinite(total) || total <= 0) {
    return "不明";
  }
  const n = Math.max(0, Math.min(part, total));
  return `${percentOf(n, total)}%`;
}
