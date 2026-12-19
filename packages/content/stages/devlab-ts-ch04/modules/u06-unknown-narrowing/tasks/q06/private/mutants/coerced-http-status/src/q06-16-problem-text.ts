// 問16 例外と文字列はメッセージを、既知の HTTP ステータスは対応する説明を返す
//     例: problemText(new Error("失敗")) → "失敗"
// 引数と戻り値に型注釈を付けます。
// Error かどうかは instanceof Error で確かめます。
export function problemText(value: unknown): string {
  if (value instanceof Error) {
    return value.message;
  }
  if (typeof value === "string" && !/^\d+$/.test(value)) {
    return value;
  }
  switch (Number(value)) {
    case 200:
      return "OK";
    case 201:
      return "Created";
    case 404:
      return "Not Found";
    case 500:
      return "Internal Server Error";
    default:
      return "エラー";
  }
}

export function errorLines(values: readonly unknown[]): string[] {
  const lines: string[] = [];
  for (const [i, value] of values.entries()) {
    if (value === null || value === undefined) {
      continue;
    }
    lines.push(`${i + 1}: ${problemText(value)}`);
  }
  return lines;
}
