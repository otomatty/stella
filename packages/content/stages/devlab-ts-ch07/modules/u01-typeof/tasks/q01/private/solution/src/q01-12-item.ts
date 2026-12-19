// 問12 型 Item を、関数 makeItem の戻り値の型として作る（ReturnType<typeof makeItem>）
// 定義済みの関数は書き換えません。

export function makeItem(name: string, price: number) {
  return { name, price, createdAt: 0 };
}

export type Item = ReturnType<typeof makeItem>;

export function affordable(items: readonly Item[], limit: number): Item[] {
  return items
    .filter((item) => item.price <= limit)
    .sort((a, b) => a.price - b.price)
    .map((item) => ({ ...item }));
}
