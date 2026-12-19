// 問19 { x } と { y } を合わせて { x, y } にする
//     例: combine({ x: 1 }, { y: 2 }) → { x: 1, y: 2 }
// 引数と戻り値には型注釈を付けます。
// 2つのオブジェクトをスプレッド構文でまとめます。
export function combine(a: { x: number }, b: { y: number }): { x: number; y: number } {
  return { ...a, ...b };
}

export function translate(
  point: { readonly x: number; readonly y: number },
  delta: { x?: number; y?: number },
): { x: number; y: number; distance: number } {
  const { x = 0, y = 0 } = delta;
  const next = combine({ x: point.x + x }, { y: point.y + y });
  return { ...next, distance: Math.abs(next.x) + Math.abs(next.y) };
}
