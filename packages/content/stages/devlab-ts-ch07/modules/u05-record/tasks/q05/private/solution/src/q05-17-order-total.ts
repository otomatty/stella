// 問17 価格表 Record<Category, number> と、注文 Partial<Record<Category, number>>（カテゴリごとの個数。ないカテゴリは 0 個）から合計金額を返す
//     例: orderTotal({ food: 300, drink: 150, other: 500 }, { food: 2 }) → 600
// 引数と戻り値に型注釈を付けます。

export type Category = "food" | "drink" | "other";

export function orderTotal(
  prices: Record<Category, number>,
  order: Partial<Record<Category, number>>,
): number {
  const categories: Category[] = ["food", "drink", "other"];
  let total = 0;
  for (const category of categories) {
    total += prices[category] * (order[category] ?? 0);
  }
  return total;
}

export function combined(
  prices: Record<Category, number>,
  ...orders: Partial<Record<Category, number>>[]
): { counts: Record<Category, number>; total: number } {
  const counts: Record<Category, number> = { food: 0, drink: 0, other: 0 };
  const categories: Category[] = ["food", "drink", "other"];
  for (const order of orders) {
    for (const key of categories) {
      counts[key] += order[key] ?? 0;
    }
  }
  return { counts, total: orderTotal(prices, counts) };
}
