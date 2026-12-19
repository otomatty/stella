// 問16 interface Point2D（x、y）と、それを継承した interface Point3D（z を足す）、関数 length3d(p: Point3D): number（原点からの距離。Math.hypot）を書く
//     例: length3d({ x: 1, y: 2, z: 2 }) → 3
// 型は interface で宣言してください。
// インターフェースの継承には extends を使ってください。
// 引数と戻り値には型注釈を付けてください。
export interface Point2D {
  x: number;
  y: number;
}

export interface Point3D extends Point2D {
  z: number;
}

export function length3d(p: Point3D): number {
  return Math.hypot(p.x, p.y, p.z);
}

export function nearest(
  points: readonly Point3D[],
  accept: (p: Point2D) => boolean,
): Point3D | undefined {
  let best: Point3D | undefined;
  for (const p of points) {
    if (accept(p) && (best === undefined || length3d(p) < length3d(best))) {
      best = p;
    }
  }
  return best;
}
