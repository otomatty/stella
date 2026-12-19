// 問16 価格表 Record<Category, number> から、category の価格を返す
//     例: priceOf({ food: 300, drink: 150, other: 500 }, "drink") → 150
// 引数と戻り値に型注釈を付けます。

export type Category = "food" | "drink" | "other";

export function priceOf(prices: Record<Category, number>, category: Category): number {
  return prices[category];
}

export function priceLines(
  prices: Record<Category, number>,
  orders: readonly { category: Category; count: number }[],
): { category: Category; subtotal: number }[] {
  return orders
    .filter((x) => x.count !== 0)
    .map((x) => ({ category: x.category, subtotal: priceOf(prices, x.category) * x.count }));
}
