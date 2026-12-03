export function canSendNotice(isWeekday, hour) {
  return isWeekday || hour >= 18;
}
