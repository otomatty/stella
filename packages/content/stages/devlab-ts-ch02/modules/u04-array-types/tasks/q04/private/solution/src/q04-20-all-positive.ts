// 問20 すべての要素が0より大きければ true（every を使う）
//     例: allPositive([1, 2, 3]) → true
// 引数と戻り値には型注釈を付けます。
export function allPositive(numbers: readonly number[]): boolean {
  return numbers.every((n) => n > 0);
}

export function shipment(lines: readonly { name: string; stock: number; count?: number }[]): {
  ready: boolean;
  total: number;
  missing: string[];
} {
  const counts: number[] = [];
  const missing: string[] = [];
  for (const { name, stock, count = 1 } of lines) {
    counts.push(count);
    if (count <= 0 || stock < count) {
      missing.push(name);
    }
  }
  const ready = lines.length > 0 && allPositive(counts) && missing.length === 0;
  let total = 0;
  if (ready) {
    for (const n of counts) {
      total += n;
    }
  }
  return { ready, total, missing };
}
