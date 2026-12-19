// 問2 keyFn(要素) が返す文字列ごとの数。戻り値は Record<string, number>
//     例: countItems([1, 2, 3], (n) => (n % 2 === 0 ? "偶数" : "奇数")) → { 奇数: 2, 偶数: 1 }
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。

export function countItems<T>(
  items: readonly T[],
  keyFn: (item: T) => string,
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const item of items) {
    const key = keyFn(item);
    const value = Object.hasOwn(counts, key) ? (counts[key] ?? 0) : 0;
    Object.defineProperty(counts, key, {
      value: value + 1,
      enumerable: true,
      writable: true,
      configurable: true,
    });
  }
  return counts;
}
