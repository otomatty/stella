export function yenWithTax(price: number, rate: number): string {
  return `${Math.round(price * (1 + rate))}円`;
}
