// 問19 小数第2位までに四捨五入する
//     例: roundTo2(1.234) → 1.23
// 戻り値には型注釈を付けてください。
// Math.round が使えます。
export function roundTo2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function growthRate(before: number, after: number): number {
  if (before <= 0 || !Number.isFinite(before) || !Number.isFinite(after)) {
    throw new Error("計算できません");
  }
  return roundTo2(((after - before) / before) * 100);
}
