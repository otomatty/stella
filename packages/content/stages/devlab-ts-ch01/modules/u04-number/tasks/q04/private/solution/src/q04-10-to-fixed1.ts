// 問10 小数第1位までの文字列にする（toFixed を使う）
//     例: toFixed1(3.14159) → "3.1"
// 戻り値には型注釈を付けてください。
export function toFixed1(n: number): string {
  return n.toFixed(1);
}

export function reading(n: number, offset: number): string {
  const value = Math.max(0, Math.min(100, n + offset));
  return `${toFixed1(value)}度`;
}
