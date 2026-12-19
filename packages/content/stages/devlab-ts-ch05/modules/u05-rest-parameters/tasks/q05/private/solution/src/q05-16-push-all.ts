// 問16 target の末尾に残りの数をすべて足し、足した後の長さを返す
//     例: pushAll([0], 1, 2) → 3
// 引数と戻り値には型注釈を付けてください。
// 個数が決まっていない引数は、...numbers: number[] のような残余引数で受け取ってください。

export function pushAll(target: number[], ...values: number[]): number {
  return target.push(...values);
}

export function appendRange(
  target: number[],
  bounds: [number, number],
  ...values: number[]
): number {
  const [min, max] = bounds;
  if (min > max) {
    throw new Error("範囲外です");
  }
  return pushAll(target, ...values.filter((v) => min <= v && v <= max));
}
