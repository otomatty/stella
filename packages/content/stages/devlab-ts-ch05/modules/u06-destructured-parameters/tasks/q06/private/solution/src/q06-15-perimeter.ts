// 問15 { width, height } の周りの長さ
//     例: perimeter({ width: 3, height: 4 }) → 14
// 引数と戻り値には型注釈を付けてください。
// オブジェクトは引数の位置で分割代入してください。

export function perimeter({ width, height }: { width: number; height: number }): number {
  return (width + height) * 2;
}

export function frameCost({
  width,
  height,
  unit = 100,
}: {
  width: number;
  height: number;
  unit?: number;
}): number {
  if (width <= 0 || height <= 0) {
    throw new Error("辺が不正です");
  }
  return perimeter({ width, height }) * unit;
}
