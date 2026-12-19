// 問19 n と、省略できる min と max。min 以上 max 以下なら true。省略したら min は 0、max は 100
//     例: inRange(150) → false
// 引数と戻り値には型注釈を付けてください。
// 省略できる引数は ? で宣言し、関数の中で ?? や === undefined で省略を扱ってください。

export function inRange(n: number, min?: number, max?: number): boolean {
  return n >= (min ?? 0) && n <= (max ?? 100);
}

export function keepRange(
  target: number[],
  values: readonly number[],
  min?: number,
  max?: number,
): number {
  if ((min ?? 0) > (max ?? 100)) {
    throw new RangeError("範囲が不正です");
  }
  const before = target.length;
  for (const value of values) {
    if (inRange(value, min, max)) {
      target.push(value);
    }
  }
  return target.length - before;
}
