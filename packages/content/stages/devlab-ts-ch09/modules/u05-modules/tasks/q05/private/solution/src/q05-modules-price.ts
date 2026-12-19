// モジュールに分ける: TAX_RATE と priceWithTax（応用問題）
export const TAX_RATE = 0.1;

export function priceWithTax(price: number): number {
  return Math.round(price * (1 + TAX_RATE));
}

export function linePrice(price: number, quantity: number): number {
  if (!Number.isInteger(price) || price < 0 || !Number.isInteger(quantity) || quantity < 1) {
    throw new RangeError("明細が不正です");
  }
  return priceWithTax(price) * quantity;
}
