// 問11 warn と error なら true、debug と info なら false
//     例: shouldNotify("warn") → true
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type LogLevel = "debug" | "info" | "warn" | "error";

export function shouldNotify(level: LogLevel): boolean {
  switch (level) {
    case "debug":
    case "info":
      return false;
    case "warn":
    case "error":
      return true;
    default:
      return assertNever(level);
  }
}

export function notifyIndices(levels: readonly LogLevel[]): number[] {
  const positions: number[] = [];
  for (const [i, level] of levels.entries()) {
    if (shouldNotify(level)) {
      positions.push(i);
    }
  }
  return positions;
}
