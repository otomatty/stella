// 問19 型 UserLabels を、User のすべてのプロパティ名をキー、文字列を値にした型として作る（Record<keyof User, string>）。あわせて、その型の定数 USER_LABELS を export する（id は "ID"、name は "名前"、email は "メール"、age は "年齢"）

export type User = { id: number; name: string; email: string; age: number };

export type UserLabels = Record<keyof User, string>;

export const USER_LABELS: UserLabels = { id: "ID", name: "名前", email: "メール", age: "年齢" };

export function labeledDiff(a: User, b: User, keys: readonly (keyof UserLabels)[]): string[] {
  const seen: (keyof UserLabels)[] = [];
  const out: string[] = [];
  for (const key of keys) {
    if (a[key] !== b[key] && !seen.includes(key)) {
      seen.push(key);
      out.push(`${USER_LABELS[key]}: ${a[key]} → ${b[key]}`);
    }
  }
  return out;
}
