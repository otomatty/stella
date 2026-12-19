// 問17 直角三角形の2辺から、斜辺の長さを返す（Math.hypot または Math.sqrt）
//     例: hypotenuse(3, 4) → 5
// 戻り値には型注釈を付けてください。
export function hypotenuse(a: number, b: number): number {
  return Math.hypot(a, b);
}

export function walkingDistance(x1: number, y1: number, x2: number, y2: number): number {
  const d = hypotenuse(Math.abs(x2 - x1), Math.abs(y2 - y1));
  return Math.ceil(d / 0.8);
}
