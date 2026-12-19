// 問18 log の末尾に "call(x)" を足してから、fn(x) の結果を返す
//     例: withLog(log, (n) => n * 2, 5) → 10（log に "call(5)" が足される）
// 引数と戻り値には型注釈を付けてください。
// コールバックの型は (n: number) => number のように書いてください。

export function withLog(log: string[], fn: (n: number) => number, x: number): number {
  log.push(`call(${x})`);
  return fn(x);
}

export function mapLogged(
  log: string[],
  values: readonly number[],
  fn: (n: number) => number,
  limit?: number,
): number[] {
  if (limit !== undefined && (!Number.isInteger(limit) || limit < 0)) {
    throw new RangeError("上限が不正です");
  }
  const out: number[] = [];
  for (const value of values) {
    if (out.length === (limit ?? values.length)) {
      break;
    }
    out.push(withLog(log, fn, value));
  }
  return out;
}
