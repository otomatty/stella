export function initials(a: string, b: string): string {
  const x = a.trim().charAt(0).toUpperCase();
  const y = b.trim().charAt(0).toUpperCase();
  return `${x === "" ? "?" : x}${y === "" ? "?" : y}`;
}
