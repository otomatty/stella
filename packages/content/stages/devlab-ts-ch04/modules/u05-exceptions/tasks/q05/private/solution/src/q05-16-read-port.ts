// 問16 JSON の文字列から port（数値）を取り出す。JSON として読めないか、port が数値でなければ "port がありません" の Error を投げる
//     例: readPort('{"port":8080}') → 8080
// 引数と戻り値に型注釈を付けます。
// 例外は throw new Error("メッセージ") で投げます。
// JSON.parse を try-catch で囲みます。
export function readPort(json: string): number {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    throw new Error("port がありません");
  }
  if (
    typeof data === "object" &&
    data !== null &&
    "port" in data &&
    typeof data.port === "number"
  ) {
    return data.port;
  }
  throw new Error("port がありません");
}

export function checkedPort(json: string): number {
  const port = readPort(json);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new RangeError("port が範囲外です");
  }
  return port;
}
