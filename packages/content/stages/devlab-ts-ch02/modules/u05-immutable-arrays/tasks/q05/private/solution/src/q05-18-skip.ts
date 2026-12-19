// 問18 先頭の n 個を除いた新しい配列を返す
//     例: skip([1, 2, 3, 4], 2) → [3, 4]
// 引数と戻り値には型注釈を付けます。
// 配列の一部を取り出すには slice が使えます。
export function skip(numbers: readonly number[], n: number): number[] {
  return numbers.slice(n);
}

export function page(
  numbers: readonly number[],
  options: { page?: number; size?: number },
): { items: number[]; more: boolean } {
  const { page: index = 1, size = 3 } = options;
  if (!Number.isInteger(index) || !Number.isInteger(size) || index <= 0 || size <= 0) {
    throw new Error("ページが不正です");
  }
  const rest = skip(numbers, (index - 1) * size);
  return { items: rest.slice(0, size), more: rest.length > size };
}
