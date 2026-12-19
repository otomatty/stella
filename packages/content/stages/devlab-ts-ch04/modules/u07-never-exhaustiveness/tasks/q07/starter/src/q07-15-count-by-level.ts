// 問15 ログの重要度ごとの数を { debug, info, warn, error } で返す（switch で数える）
//     例: countByLevel(["info", "warn", "info"]) → { debug: 0, info: 2, warn: 1, error: 0 }
// 引数と戻り値に型注釈を付けます。
// switch の default で、用意されている assertNever を呼びます。
// countByLevel は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習　問9、問10、問11、04章Q02問20、04章Q03問2

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type LogLevel = "debug" | "info" | "warn" | "error";

export function countByLevel() {}
