export function canReserveItem(isSuspended, stock, hasVoucher) {
  if (isSuspended) {
    return false;
  }
  return stock > 0 || hasVoucher;
}
