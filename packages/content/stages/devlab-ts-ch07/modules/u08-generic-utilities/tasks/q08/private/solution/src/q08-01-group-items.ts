// 問1 keyFn(要素) が返す文字列ごとにまとめる。戻り値は Record<string, T[]>
//     例: groupItems(["ab", "c", "de"], (s) => String(s.length)) → { "2": ["ab", "de"], "1": ["c"] }
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。

export function groupItems<T>(
  items: readonly T[],
  keyFn: (item: T) => string,
): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const key = keyFn(item);
    if (!Object.hasOwn(groups, key)) {
      Object.defineProperty(groups, key, {
        value: [],
        enumerable: true,
        writable: true,
        configurable: true,
      });
    }
    groups[key]?.push(item);
  }
  return groups;
}
