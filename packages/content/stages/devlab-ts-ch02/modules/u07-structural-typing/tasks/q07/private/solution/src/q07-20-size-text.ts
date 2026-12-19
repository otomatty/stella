// 問20 「width × height」の文字列を返す
//     例: sizeText(A4の紙) → "210 × 297"
// 引数と戻り値には型注釈を付けます。

export type Paper = { width: number; height: number };

export function sizeText(x: { width: number; height: number }): string {
  return `${x.width} × ${x.height}`;
}

export function sizeSummary(
  items: readonly { width: number; height: number }[],
  options: { minArea?: number },
): { total: number; largest: [number, string] | undefined } {
  const min = options.minArea ?? 0;
  let total = 0;
  let best = -1;
  let largest: [number, string] | undefined;
  for (const [i, item] of items.entries()) {
    const area = item.width * item.height;
    if (area >= min) {
      total += area;
      if (area > best) {
        best = area;
        largest = [i, sizeText(item)];
      }
    }
  }
  return { total, largest };
}
