export function nameBadge(name: string, width: number, guest: boolean): string {
  const initial = name.slice(0, 1).toUpperCase();
  const text = `${initial}${"-".repeat(width - 1)}`;
  return guest ? `客${text}` : text;
}
