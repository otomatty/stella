// 問14 message と、省略できる level（"info" か "warn"）。「[INFO] message」の形。省略したら info
//     例: logText("起動", "warn") → "[WARN] 起動"
// 引数と戻り値には型注釈を付けてください。
// 省略できる引数は ? で宣言し、関数の中で ?? や === undefined で省略を扱ってください。

export function logText(message: string, level?: "info" | "warn"): string {
  return `[${(level ?? "info").toUpperCase()}] ${message}`;
}

export function writeLog(lines: string[], message: string, level?: "info" | "warn"): void {
  const text = message.trim();
  if (text !== "") {
    const line = logText(text, level);
    if (lines.at(-1) !== line) {
      lines.push(line);
    }
  }
}
