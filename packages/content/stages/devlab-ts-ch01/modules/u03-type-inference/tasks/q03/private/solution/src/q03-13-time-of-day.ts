export function timeOfDay(hour: number) {
  if (hour < 0 || hour > 23) {
    return undefined;
  }
  return hour < 12 ? "午前" : "午後";
}
