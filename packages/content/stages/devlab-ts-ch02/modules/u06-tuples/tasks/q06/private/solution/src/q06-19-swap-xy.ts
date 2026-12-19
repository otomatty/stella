// 問19 座標 [x, y] を [y, x] にする
//     例: swapXY([1, 2]) → [2, 1]
// 引数と戻り値には型注釈を付けます。
// タプルの要素は配列の分割代入で取り出せます。
export function swapXY([x, y]: [number, number]): [number, number] {
  return [y, x];
}

export function mirrorRoute(points: readonly [number, number][]): [number, number][] {
  return [...points]
    .reverse()
    .filter(([x, y]) => x !== 0 || y !== 0)
    .map((p) => swapXY(p));
}
