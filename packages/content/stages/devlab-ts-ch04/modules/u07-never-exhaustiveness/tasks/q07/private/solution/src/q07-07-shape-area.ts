// 問7 面積を返す。円は Math.PI × 半径 × 半径
//     例: shapeArea({ kind: "square", size: 3 }) → 9
// 引数と戻り値に型注釈を付けます。
// switch で分け、default で用意されている assertNever を呼んだ結果を返します。
export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Shape = { kind: "circle"; radius: number } | { kind: "square"; size: number };

export function shapeArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius * shape.radius;
    case "square":
      return shape.size * shape.size;
    default:
      return assertNever(shape);
  }
}

export function shapeTotal(shapes: readonly Shape[]): number {
  let total = 0;
  for (const s of shapes) {
    total += shapeArea(s);
  }
  return total;
}
