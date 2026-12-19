export function countText(raw: string, unit: string): string {
  const n = Number(raw);
  const suffix = unit.trim();
  if (raw.trim() === "" || !Number.isInteger(n) || n < 0 || suffix === "") {
    return "入力エラー";
  }
  return `${n}${suffix}`;
}
