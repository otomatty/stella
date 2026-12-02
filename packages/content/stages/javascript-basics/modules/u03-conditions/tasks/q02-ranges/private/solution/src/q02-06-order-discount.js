export function orderDiscount(count) {
  if (count >= 20) {
    return 500;
  } else if (count >= 10) {
    return 200;
  } else {
    return 0;
  }
}
