export function shippingFee(total) {
  if (total >= 6000) {
    return 0;
  } else if (total >= 4000) {
    return 300;
  } else {
    return 600;
  }
}
