// 問20 前後の空白を取り除いた文字列を返す。空になるなら "空です" の Error を投げる
//     例: requireText("  a ") → "a"
// 引数と戻り値に型注釈を付けます。
// 例外は throw new Error("メッセージ") で投げます。
export function requireText(text: string): string {
  const trimmed = text.trim();
  if (trimmed === "") {
    throw new Error("空です");
  }
  return trimmed;
}

export function portBatch(
  lines: readonly string[],
  log: string[],
): { ports: number[]; errors: string[] } {
  const ports: number[] = [];
  const errors: string[] = [];
  for (const [i, line] of lines.entries()) {
    try {
      const data: unknown = JSON.parse(requireText(line));
      if (
        typeof data !== "object" ||
        data === null ||
        !("port" in data) ||
        typeof data.port !== "number"
      ) {
        throw new Error("portなし");
      }
      const port = data.port;
      if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new RangeError("1〜65535の整数が必要です");
      }
      ports.push(port);
    } catch (error) {
      if (!(error instanceof Error)) {
        throw error;
      }
      let reason: string;
      switch (error.name) {
        case "SyntaxError":
          reason = "JSON不正";
          break;
        case "RangeError":
          reason = "範囲外";
          break;
        default:
          reason = error.message;
      }
      errors.push(`${i + 1}行目: ${reason}`);
    } finally {
      log.push(String(i + 1));
    }
  }
  return { ports, errors };
}
