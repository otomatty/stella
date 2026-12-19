export function reception(name: string, age: number, licensed: boolean, member: boolean): string {
  if (age < 18 || age > 70 || !licensed) {
    return `${name}さん（対象外）`;
  }
  const fee = member ? 1250 : 2500;
  return `${name}さん（${fee.toLocaleString("ja-JP")}円）`;
}
