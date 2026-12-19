// 問15 引数の位置で price と stock を分割代入し、在庫金額（価格 × 在庫）を返す
//     例: stockValue(りんご) → 1800
// 引数と戻り値には型注釈を付けます。
// 定義済みの Item 型を使います。

export type Item = { id: number; name: string; price: number; stock: number };

export function stockValue({ price, stock }: Item): number {
  return price * stock;
}

export function projectedValue(item: Item, change: { price?: number; arrival?: number }): number {
  const { price = item.price, arrival = 0 } = change;
  return stockValue({ ...item, price, stock: item.stock + arrival });
}
