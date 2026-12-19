export function usableName(text: string, max: number): boolean {
  const n = text.trim().length;
  return n >= 1 && n <= max;
}
