export function isText(value: unknown): value is string {
  return typeof value === "string";
}
export function isEmailLike(value: unknown): boolean {
  return isText(value) && value.includes("@");
}
export function addresses(values: readonly unknown[]): string[] {
  const result: string[] = [];
  for (const value of values) {
    if (isText(value) && isEmailLike(value)) {
      const s = value.trim();
      if (!result.includes(s)) {
        result.push(s);
      }
    }
  }
  return result;
}
