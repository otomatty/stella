// 問18 SITE_NAME と products を import し、"サンプル商店: りんご、みかん、ぶどう" の形の文字列を返す catalog() を書く（商品名を「、」でつなぐ）
//     例: catalog() → "サンプル商店: りんご、みかん、ぶどう"
// import 元は ./shared/q05-modules.lib です。

import { SITE_NAME, products } from "./shared/q05-modules.lib";

export function catalog(): string {
  return `${SITE_NAME}: ${products.map((p) => p.name).join("、")}`;
}

import { priceWithTax, formatYen } from "./shared/q05-modules.lib";
export function budgetCatalog(
  max: number,
  hidden: ReadonlySet<string>,
): { title: string; prices: Map<string, string> } {
  if (max < 0) {
    throw new RangeError("上限が負です");
  }
  const prices = new Map<string, string>();
  const list = products
    .filter((p) => !hidden.has(p.name) && priceWithTax(p.price) <= max)
    .sort((a, b) => a.price - b.price);
  for (const p of list) {
    prices.set(p.name, formatYen(priceWithTax(p.price)));
  }
  return { title: `${SITE_NAME}（${prices.size}件）`, prices };
}
