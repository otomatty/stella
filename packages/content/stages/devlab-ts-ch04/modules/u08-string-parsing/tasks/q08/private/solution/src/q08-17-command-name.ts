// 問17 前後の空白を取り除き、最初の単語を小文字にして返す。空なら "コマンドがありません" の Error
//     例: commandName("  ADD 1 2") → "add"
// 引数と戻り値に型注釈を付けます。
// 文字列を split で区切ります。
export function commandName(text: string): string {
  const first = text.trim().split(/\s+/)[0] ?? "";
  if (first === "") {
    throw new Error("コマンドがありません");
  }
  return first.toLowerCase();
}

export function commandKind(line: string): "計算" | "照会" | "不明" {
  switch (commandName(line)) {
    case "add":
    case "sub":
    case "mul":
    case "div":
      return "計算";
    case "help":
    case "status":
      return "照会";
    default:
      return "不明";
  }
}

export function countCommands(lines: readonly string[]): {
  calc: number;
  query: number;
  invalid: number;
} {
  const totals = { calc: 0, query: 0, invalid: 0 };
  for (const line of lines) {
    try {
      const kind = commandKind(line);
      if (kind === "計算") {
        totals.calc++;
      } else if (kind === "照会") {
        totals.query++;
      } else {
        totals.invalid++;
      }
    } catch {
      totals.invalid++;
    }
  }
  return totals;
}
