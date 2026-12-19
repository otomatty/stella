export function taxedOffer(price: number, discount: number) {
  if (price < 0 || discount < 0 || discount > price) {
    return undefined;
  }
  const rate = 0.1;
  const net = price - discount;
  const tax = Math.floor(net * rate);
  return net + tax;
}
