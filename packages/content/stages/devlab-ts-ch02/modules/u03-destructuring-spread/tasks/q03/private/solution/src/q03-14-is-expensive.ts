// 問14 引数の位置で price を分割代入し、1000円以上なら true を返す
//     例: isExpensive(りんご) → false
// 引数と戻り値には型注釈を付けます。
// 定義済みの Item 型を使います。

export type Item = { id: number; name: string; price: number; stock: number };

export function isExpensive({ price }: Item): boolean {
  return price >= 1000;
}

export function freeShipping(item: Item, quantity: number): boolean {
  const { price, stock } = item;
  return quantity > 0 && quantity <= stock && isExpensive({ ...item, price: price * quantity });
}
