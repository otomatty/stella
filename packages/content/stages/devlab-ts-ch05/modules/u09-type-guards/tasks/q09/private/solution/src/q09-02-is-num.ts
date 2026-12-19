export function isNum(value: unknown): value is number {
  return typeof value === "number";
}
export function isUsableNumber(value: unknown): boolean {
  return isNum(value) && !Number.isNaN(value);
}
