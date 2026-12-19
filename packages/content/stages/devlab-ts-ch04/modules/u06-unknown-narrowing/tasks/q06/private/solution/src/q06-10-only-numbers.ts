// 問10 数値の要素だけを集めた配列を返す（for-of と push）
//     例: onlyNumbers([1, "2", 3]) → [1, 3]
// 引数と戻り値に型注釈を付けます。
// typeof で値の型を確かめます。
export function onlyNumbers(values: readonly unknown[]): number[] {
  const result: number[] = [];
  for (const value of values) {
    if (typeof value === "number") {
      result.push(value);
    }
  }
  return result;
}

export function finiteTotal(values: readonly unknown[]): number {
  let total = 0;
  for (const n of onlyNumbers(values)) {
    if (Number.isFinite(n)) {
      total += n;
    }
  }
  return total;
}
