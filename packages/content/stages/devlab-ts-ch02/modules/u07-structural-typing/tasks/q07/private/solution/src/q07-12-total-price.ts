// 問12 price の合計を返す。Product と Service が混ざった配列も渡せる。引数は readonly { price: number }[]
//     例: totalPrice([りんご, 相談]) → 3150
// 引数と戻り値には型注釈を付けます。

export type Product = { name: string; price: number; stock: number };

export type Service = { name: string; price: number; hours: number };

export function totalPrice(items: readonly { price: number }[]): number {
  let total = 0;
  for (const item of items) {
    total += item.price;
  }
  return total;
}

export function paidSummary(items: readonly { price: number }[]): [number, number] {
  const paid = items.filter((i) => i.price > 0);
  return [paid.length, totalPrice(paid)];
}
