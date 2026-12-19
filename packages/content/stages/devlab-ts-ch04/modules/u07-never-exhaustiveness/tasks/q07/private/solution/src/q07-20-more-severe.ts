export type LogLevel = "debug" | "info" | "warn" | "error";
export function assertNever(value: never): never {
  throw new Error(String(value));
}
export function levelRank(level: LogLevel): number {
  switch (level) {
    case "debug":
      return 0;
    case "info":
      return 1;
    case "warn":
      return 2;
    case "error":
      return 3;
    default:
      return assertNever(level);
  }
}
export function moreSevere(a: LogLevel, b: LogLevel): LogLevel {
  return levelRank(b) > levelRank(a) ? b : a;
}

export function worstLog(entries: readonly unknown[]): { level: LogLevel; index: number } | null {
  let worst: { level: LogLevel; index: number } | null = null;
  for (const [index, item] of entries.entries()) {
    if (typeof item !== "string") {
      continue;
    }
    const level = item.trim().toLowerCase();
    if (level !== "debug" && level !== "info" && level !== "warn" && level !== "error") {
      throw new Error("不明なレベル");
    }
    if (worst === null || moreSevere(worst.level, level) !== worst.level) {
      worst = { level, index };
    }
  }
  return worst;
}
