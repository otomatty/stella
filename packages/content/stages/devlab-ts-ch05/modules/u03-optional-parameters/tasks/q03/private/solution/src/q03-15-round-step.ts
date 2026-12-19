// 問15 n と、省略できる step。n にいちばん近い step の倍数を返す。省略したら 1
//     例: roundStep(17, 5) → 15
// 引数と戻り値には型注釈を付けてください。
// 省略できる引数は ? で宣言し、関数の中で ?? や === undefined で省略を扱ってください。

export function roundStep(n: number, step?: number): number {
  const s = step ?? 1;
  return Math.round(n / s) * s;
}

export function roundedMean(numbers: readonly number[], step?: number): number | undefined {
  if (numbers.length === 0) {
    return undefined;
  }
  let sum = 0;
  for (const n of numbers) {
    sum += n;
  }
  return roundStep(sum / numbers.length, step);
}
