// 問19 null でも配列でもないオブジェクトなら true
//     例: isPlainObject({}) → true
// 引数と戻り値に型注釈を付けます。
// 配列かどうかは Array.isArray で確かめます。
export function isPlainObject(value: unknown): boolean {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function sumPorts(values: readonly unknown[]): number {
  let total = 0;
  for (const item of values) {
    if (!isPlainObject(item) || typeof item !== "object" || item === null || !("port" in item)) {
      continue;
    }
    const port = item.port;
    if (typeof port === "number" && Number.isInteger(port) && port >= 1 && port <= 65535) {
      total += port;
    }
  }
  return total;
}
