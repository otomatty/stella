export function couponPrice(total) {
  if (total >= 1000) {
    return total - 100;
  }
  return total;
}
