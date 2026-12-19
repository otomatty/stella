// 問14 shared/q05-modules.lib の型 Product を、型として re-export する（export type { … } from …）
//     例: import { type Product } from "./q05-14-product" で使える

export type { Product } from "./shared/q05-modules.lib";

import type { Product } from "./shared/q05-modules.lib";
export function lowestPrices(products: readonly Product[]): Map<string, number> {
  const result = new Map<string, number>();
  for (const p of products) {
    if (p.price < 0) {
      throw new RangeError("価格が負です");
    }
    const before = result.get(p.name);
    if (before === undefined || before > p.price) {
      result.set(p.name, p.price);
    }
  }
  return result;
}
