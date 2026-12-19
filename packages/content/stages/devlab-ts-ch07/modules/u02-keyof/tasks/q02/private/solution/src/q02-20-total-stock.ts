// 問20 Product の配列の、key（"price" か "stock"）のプロパティの合計を返す
//     例: totalStock(products, "stock") → 8
// 引数と戻り値に型注釈を付けます。

export type Product = { code: string; price: number; stock: number };

export function totalStock(products: readonly Product[], key: "price" | "stock"): number {
  let total = 0;
  for (const product of products) {
    total += product[key];
  }
  return total;
}

export type NumericKey = "price" | "stock";
export function stockReport(
  products: readonly Product[],
  key: NumericKey,
  fields: readonly (keyof Product)[],
  labels: Record<keyof Product, string>,
  accept: (product: Product) => boolean,
): { total: number; rows: string[] } {
  const items = products.filter((p) => accept(p)).sort((a, b) => b[key] - a[key]);
  const rows = items.map((p) => fields.map((k) => `${labels[k]}=${p[k]}`).join(", "));
  return { total: totalStock(items, key), rows };
}
