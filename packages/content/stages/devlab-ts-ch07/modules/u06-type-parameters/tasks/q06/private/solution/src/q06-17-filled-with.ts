// 問17 value を length 個並べた新しい配列
//     例: filledWith(3, 0) → [0, 0, 0]
// 型変数を使い、unknown で型を置き換えないでください。

export function filledWith<T>(length: number, value: T): T[] {
  return Array.from({ length }, () => value);
}

export function filledRow<T>(length: number, initial: T, changes: readonly [number, T][]): T[] {
  const out = filledWith(length, initial);
  for (const [raw, value] of changes) {
    const i = raw < 0 ? length + raw : raw;
    if (Number.isInteger(i) && i >= 0 && i < length) {
      out[i] = value;
    }
  }
  return out;
}
