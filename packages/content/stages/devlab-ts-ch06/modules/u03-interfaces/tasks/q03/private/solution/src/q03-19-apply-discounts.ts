// 問19 interface Discount（apply(price: number): number）と、class PercentOff(rate)（rate パーセント引き。1円未満は切り捨て）、class AmountOff(amount)（amount 円引き。0 より小さくしない）、関数 applyDiscounts(price, discounts: readonly Discount[]): number（前から順に当てはめる）を書く
//     例: applyDiscounts(1000, [new PercentOff(10), new AmountOff(100)]) → 800
// 型は interface で宣言し、クラスには implements Discount を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface Discount {
  apply(price: number): number;
}

export class PercentOff implements Discount {
  constructor(private readonly rate: number) {}

  apply(price: number): number {
    return Math.floor((price * (100 - this.rate)) / 100);
  }
}

export class AmountOff implements Discount {
  constructor(private readonly amount: number) {}

  apply(price: number): number {
    return Math.max(price - this.amount, 0);
  }
}

export function applyDiscounts(price: number, discounts: readonly Discount[]): number {
  let result = price;
  for (const discount of discounts) {
    result = discount.apply(result);
  }
  return result;
}

export function receipt(
  prices: readonly number[],
  ...discounts: Discount[]
): { total: number; saved: number; lines: number[] } {
  let total = 0;
  let saved = 0;
  const lines: number[] = [];
  for (const price of prices) {
    const current = applyDiscounts(price, discounts);
    total += current;
    saved += price - current;
    lines.push(current);
  }
  return { total, saved, lines };
}
