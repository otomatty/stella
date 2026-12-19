// 問17 定数 SIZE_PX を { S: 12, M: 16, L: 20 } として as const で宣言して export し、sizePx(size: "S" | "M" | "L") を書く
//     例: sizePx("L") → 20
// 引数と戻り値に型注釈を付ける。

export const SIZE_PX = { S: 12, M: 16, L: 20 } as const;

export function sizePx(size: "S" | "M" | "L"): number {
  return SIZE_PX[size];
}

export function layoutSize(
  items: readonly ({ size: "S" | "M" | "L" } & { count: number })[],
  gap: number,
): number {
  let total = 0;
  let count = 0;
  for (const item of items) {
    total += sizePx(item.size) * item.count;
    count += item.count;
  }
  return total + Math.max(0, count - 1) * gap;
}
