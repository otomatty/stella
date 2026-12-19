// 問15 fn() を呼んでその値を返す。fn が例外を投げたら fallback を返す
//     例: tryOr(() => JSON.parse("{"), 0) → 0
// 引数と戻り値に型注釈を付けます。

export function tryOr(fn: () => number, fallback: number): number {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

export function sumWithFallback(
  tasks: ReadonlyMap<string, () => number>,
  fallback: number,
): { total: number; failed: string[] } {
  const failed: string[] = [];
  let total = 0;
  for (const [key, task] of tasks) {
    total += tryOr(() => {
      try {
        return task();
      } catch (error) {
        failed.push(key);
        throw error;
      }
    }, fallback);
  }
  return { total, failed };
}
