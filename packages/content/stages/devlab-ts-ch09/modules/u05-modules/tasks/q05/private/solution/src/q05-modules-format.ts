// モジュールに分ける: formatYen（応用問題）
export default function formatYen(amount: number): string {
  return `${amount.toLocaleString("ja-JP")}円`;
}

export function formatDays(totals: ReadonlyMap<string, number>): string[] {
  return [...totals.keys()].sort().map((day) => `${day}: ${formatYen(totals.get(day) ?? 0)}`);
}
