// 問8 x と y から座標 [x, y] を作る
//     例: toPoint(1, 2) → [1, 2]
// 引数と戻り値には型注釈を付けます。
export function toPoint(x: number, y: number): [number, number] {
  return [x, y];
}

export function relativePoint(
  origin: { readonly x: number; readonly y: number },
  target: { readonly x: number; readonly y: number },
): [number, number] {
  const { x, y } = target;
  return toPoint(x - origin.x, y - origin.y);
}
