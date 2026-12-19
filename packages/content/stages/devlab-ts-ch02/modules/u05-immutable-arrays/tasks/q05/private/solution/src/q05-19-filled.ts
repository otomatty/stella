// 問19 value を length 個並べた新しい配列を返す
//     例: filled(3, 0) → [0, 0, 0]
// 引数と戻り値には型注釈を付けます。
export function filled(length: number, value: number): number[] {
  return Array.from({ length }, () => value);
}

export function fixedWidth(
  numbers: readonly number[],
  size: number,
  options: { pad?: number },
): number[] {
  const head = numbers.slice(0, size);
  return [...head, ...filled(size - head.length, options.pad ?? -1)];
}
