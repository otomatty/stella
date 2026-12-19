// 問18 2つの点 { x, y } の距離を返す。分割代入で名前を付け替える（{ x: x1, y: y1 }）
//     例: distanceBetween({ x: 0, y: 0 }, { x: 3, y: 4 }) → 5
// 引数と戻り値には型注釈を付けてください。
// 2つの点は、それぞれ引数の位置で分割代入してください。

export function distanceBetween(
  { x: x1, y: y1 }: { x: number; y: number },
  { x: x2, y: y2 }: { x: number; y: number },
): number {
  return Math.hypot(x2 - x1, y2 - y1);
}

export function pathDistance(
  { x, y }: { x: number; y: number },
  ...points: { x: number; y: number }[]
): number {
  let prev = { x, y };
  let total = 0;
  for (const next of points) {
    total += distanceBetween(prev, next);
    prev = next;
  }
  return total;
}
