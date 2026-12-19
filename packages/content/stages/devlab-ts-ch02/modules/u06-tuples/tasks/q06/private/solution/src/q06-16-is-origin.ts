// 問16 座標 [x, y] が原点（0, 0）なら true
//     例: isOrigin([0, 0]) → true
// 引数と戻り値には型注釈を付けます。
// タプルの要素は配列の分割代入で取り出せます。
export function isOrigin(point: [number, number]): boolean {
  const [x, y] = point;
  return x === 0 && y === 0;
}

export function returnCount(steps: readonly [number, number][]): number {
  let x = 0;
  let y = 0;
  let count = 0;
  for (const [dx, dy] of steps) {
    x += dx;
    y += dy;
    if (isOrigin([x, y])) {
      count++;
    }
  }
  return count;
}
