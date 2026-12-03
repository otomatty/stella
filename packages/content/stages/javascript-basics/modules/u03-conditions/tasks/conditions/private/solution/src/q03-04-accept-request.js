export function canAcceptRequest(isOpen, slots) {
  if (!isOpen) {
    return false;
  }
  return slots > 0;
}
