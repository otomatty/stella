// 問10 "[DEBUG]"、"[INFO]"、"[WARN]"、"[ERROR]" を返す
//     例: levelPrefix("info") → "[INFO]"
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type LogLevel = "debug" | "info" | "warn" | "error";

export function levelPrefix(level: LogLevel): string {
  switch (level) {
    case "debug":
      return "[DEBUG]";
    case "info":
      return "[INFO]";
    case "warn":
      return "[WARN]";
    case "error":
      return "[ERROR]";
    default:
      return assertNever(level);
  }
}

export function logText(level: LogLevel, message: string): string {
  const text = message.trim();
  const label = levelPrefix(level);
  return text === "" ? label : `${label} ${text}`;
}
