// 問20 key の値を返す。なければ fallback
//     例: lookupOr({ ja: "こんにちは" }, "en", "?") → "?"
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: string } の形で書きます。
// キーがない場合の値は ?? で補えます。
export function lookupOr(record: { [key: string]: string }, key: string, fallback: string): string {
  return Object.hasOwn(record, key) ? (record[key] ?? fallback) : fallback;
}

export function invoiceRows(
  prices: { [sku: string]: number },
  names: { [sku: string]: string },
  orders: readonly { sku: string; count?: number }[],
): { rows: [string, number][]; total: number } {
  const rows: [string, number][] = [];
  let total = 0;
  for (const { sku, count = 1 } of orders) {
    const unit = prices[sku];
    if (!Object.hasOwn(prices, sku) || unit === undefined) {
      throw new Error("単価がありません");
    }
    const amount = unit * count;
    rows.push([lookupOr(names, sku, sku), amount]);
    total += amount;
  }
  return { rows, total };
}
