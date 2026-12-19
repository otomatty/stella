// 問15 読み取り専用の座標 { x, y } の x を1増やした、新しい座標を返す
//     例: moveRight({ x: 1, y: 2 }) → { x: 2, y: 2 }
// 引数と戻り値には型注釈を付けます。
export function moveRight(point: { readonly x: number; readonly y: number }): {
  readonly x: number;
  readonly y: number;
} {
  return { x: point.x + 1, y: point.y };
}

export function shift(
  point: { readonly x: number; readonly y: number },
  options: { steps?: number; max?: number },
): { readonly x: number; readonly y: number } {
  const next = point.x + (options.steps ?? 1);
  const x = options.max === undefined ? next : Math.min(options.max, next);
  return { x, y: point.y };
}
