// 問15 shared/q05-modules.lib の export をすべて、library という名前のまとまりとして re-export する（export * as … from …）
//     例: library.SITE_NAME → "サンプル商店"

export * as library from "./shared/q05-modules.lib";

import * as shop from "./shared/q05-modules.lib";
export function offers(names: readonly string[]): string[] {
  const result: string[] = [];
  for (const name of new Set(names)) {
    const found = shop.products.find((item) => item.name === name);
    if (found !== undefined) {
      result.push(`${name}: ${shop.formatYen(shop.priceWithTax(found.price))}`);
    }
  }
  return result;
}
