export function matches(text: string, word: string, exact: boolean): boolean {
  const s = text.trim().toLowerCase();
  const key = word.trim().toLowerCase();
  return key !== "" && (exact ? s === key : s.includes(key));
}
