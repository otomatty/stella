export function canUseMemberDiscount(isMember, total) {
  return isMember && total >= 5000;
}
