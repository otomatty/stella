// 問15 "+"、"-"、"*"、"/" ならそのまま返す。それ以外は "演算子ではありません: <text>" の Error
//     例: parseOperator("*") → "*"
// 引数と戻り値に型注釈を付けます。
export function parseOperator(text: string): "+" | "-" | "*" | "/" {
  if (text === "+" || text === "-" || text === "*" || text === "/") {
    return text;
  }
  throw new Error(`演算子ではありません: ${text}`);
}

function assertNever(value: never): never {
  throw new Error(String(value));
}
export function symbolOf(raw: unknown): "加" | "減" | "乗" | "除" {
  if (typeof raw !== "string") {
    throw new TypeError("文字列が必要です");
  }
  const op = parseOperator(raw.trim());
  switch (op) {
    case "+":
      return "加";
    case "-":
      return "減";
    case "*":
      return "乗";
    case "/":
      return "除";
    default:
      return assertNever(op);
  }
}
