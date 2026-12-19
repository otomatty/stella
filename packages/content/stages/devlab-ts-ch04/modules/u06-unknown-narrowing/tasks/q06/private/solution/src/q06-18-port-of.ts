// 問18 オブジェクトで port プロパティが数値ならそれを、そうでなければ 3000 を返す
//     例: portOf({ port: 8080 }) → 8080
// 引数と戻り値に型注釈を付けます。
// プロパティの有無は in で確かめます。
export function portOf(config: unknown): number {
  if (
    typeof config === "object" &&
    config !== null &&
    "port" in config &&
    typeof config.port === "number"
  ) {
    return config.port;
  }
  return 3000;
}

export function jsonPort(text: string): number | null {
  try {
    const data: unknown = JSON.parse(text);
    const port = portOf(data);
    return Number.isInteger(port) && port > 0 && port <= 65535 ? port : null;
  } catch {
    return null;
  }
}
