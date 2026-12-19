// 問17 export const half = … の形で、n の半分を返すアロー関数を export する
//     例: half(5) → 2.5

export const half = (n: number): number => n / 2;

import { type Product, priceWithTax, formatYen } from "./shared/q05-modules.lib";
export function sale(
  items: readonly Product[],
  selected: ReadonlySet<string>,
): Map<string, string> {
  const rows = new Map<string, string>();
  for (const item of items) {
    if (item.price < 0) {
      throw new RangeError("価格が負です");
    }
    if (!rows.has(item.name)) {
      const price = selected.has(item.name) ? Math.floor(half(item.price)) : item.price;
      rows.set(item.name, formatYen(priceWithTax(price)));
    }
  }
  return rows;
}
