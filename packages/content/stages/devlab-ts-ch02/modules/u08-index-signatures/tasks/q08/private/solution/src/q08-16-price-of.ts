// 問16 価格表から item の価格を返す。なければ Error を投げる
//     例: priceOf({ りんご: 150 }, "りんご") → 150
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: number } の形で書きます。
// キーから取り出した値が undefined かどうかを確かめます。
export function priceOf(prices: { [item: string]: number }, item: string): number {
  const price = prices[item];
  if (!Object.hasOwn(prices, item) || price === undefined) {
    throw new Error(`${item} の価格がありません`);
  }
  return price;
}

export function quote(
  prices: { [item: string]: number },
  lines: readonly { item: string; count?: number }[],
): number {
  let total = 0;
  for (const { item, count = 1 } of lines) {
    total += priceOf(prices, item) * count;
  }
  return total;
}
