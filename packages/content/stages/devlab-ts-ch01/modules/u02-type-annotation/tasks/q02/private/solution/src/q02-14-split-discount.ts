export function splitDiscount(total: number, coupon: number, people: number): number {
  const due = total - coupon;
  if (due <= 0) {
    return 0;
  }
  return Math.ceil(due / people);
}
