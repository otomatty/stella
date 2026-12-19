// 問17 interface LogEntry（message: string、at: number）と、関数 latestEntry(entries: readonly LogEntry[]): LogEntry | undefined（at がいちばん大きいもの）を書く
//     例: latestEntry([{ message: "a", at: 1 }, { message: "b", at: 3 }]) → { message: "b", at: 3 }
// 型は interface で宣言してください。
// 引数と戻り値には型注釈を付けてください。
export interface LogEntry {
  message: string;
  at: number;
}

export function latestEntry(entries: readonly LogEntry[]): LogEntry | undefined {
  let latest: LogEntry | undefined;
  for (const entry of entries) {
    if (latest === undefined || entry.at > latest.at) {
      latest = entry;
    }
  }
  return latest;
}

export function printLatest(
  entries: readonly LogEntry[],
  until: number,
  write: (s: string) => void,
): boolean {
  const entry = latestEntry(entries.filter((e) => e.at <= until));
  if (entry === undefined) {
    return false;
  }
  write(`${entry.at}: ${entry.message}`);
  return true;
}
