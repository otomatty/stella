// 問15 型 Port（数値か文字列）を定義して export し、portNumber(port: Port) を書く。文字列なら Number.parseInt で数値にする
//     例: portNumber("8080") → 8080
// 引数と戻り値に型注釈を付ける。
// typeof で値の型を確かめて、場合を分ける。

export type Port = number | string;

export function portNumber(port: Port): number {
  return typeof port === "number" ? port : Number.parseInt(port, 10);
}

export function usablePort(port: Port): number | "無効" {
  if (typeof port === "string" && !/^\d+$/.test(port.trim())) {
    return "無効";
  }
  const n = portNumber(port);
  return Number.isInteger(n) && n >= 1 && n <= 65535 ? n : "無効";
}
