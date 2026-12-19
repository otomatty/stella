// 問14 interface PriceFormatter（format(n: number): string）と、それを実装する class YenFormatter を書く。"1,200円" の形
//     例: new YenFormatter().format(1200) → "1,200円"
// 型は interface で宣言し、クラスには implements PriceFormatter を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface PriceFormatter {
  format(n: number): string;
}

export class YenFormatter implements PriceFormatter {
  format(n: number): string {
    return `${n.toLocaleString("ja-JP")}円`;
  }
}

export function priceTotal(prices: readonly number[], fmt: PriceFormatter, min?: number): string {
  let sum = 0;
  for (const price of prices) {
    if (min === undefined || price >= min) {
      sum += price;
    }
  }
  return fmt.format(sum);
}
